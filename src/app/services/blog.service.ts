import { Injectable } from '@angular/core';
import { combineLatest, delay, map, Observable, of, shareReplay } from 'rxjs';

import { MOCK_POSTS } from '../data/mock-posts';
import { CategorySummary, Post } from '../models/post.model';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  // Clean code: a lista mockada fica isolada no service layer.
  // Quando voce trocar por HttpClient, os componentes continuarao consumindo Observables.
  private readonly posts$ = of(MOCK_POSTS).pipe(
    delay(350),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  getPosts(): Observable<readonly Post[]> {
    return this.posts$;
  }

  getPostById(id: number): Observable<Post | undefined> {
    return this.getPosts().pipe(
      map((posts) => posts.find((post) => post.id === id))
    );
  }

  filterPostsByTitle(searchTerm$: Observable<string>): Observable<readonly Post[]> {
    // Boa pratica Angular + RxJS: a regra de filtro e declarativa e nao exige subscribe manual no componente.
    return combineLatest([this.getPosts(), searchTerm$.pipe(map((term) => this.normalize(term)))]).pipe(
      map(([posts, normalizedTerm]) => {
        if (!normalizedTerm) {
          return posts;
        }

        return posts.filter((post) => this.normalize(post.title).includes(normalizedTerm));
      })
    );
  }

  getCategorySummary(): Observable<readonly CategorySummary[]> {
    return this.getPosts().pipe(
      map((posts) => {
        const summary = posts.reduce<Map<CategorySummary['name'], number>>((accumulator, post) => {
          const currentTotal = accumulator.get(post.category) ?? 0;
          accumulator.set(post.category, currentTotal + 1);

          return accumulator;
        }, new Map());

        return Array.from(summary, ([name, total]) => ({ name, total }));
      })
    );
  }

  private normalize(value: string): string {
    return value.trim().toLowerCase();
  }
}

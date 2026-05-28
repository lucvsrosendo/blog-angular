import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { combineLatest, debounceTime, distinctUntilChanged, map, startWith } from 'rxjs';

import { CardPostComponent } from '../../components/card-post/card-post.component';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { BlogService } from '../../services/blog.service';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CardPostComponent, SidebarComponent],
  templateUrl: './post-list.component.html'
})
export class PostListComponent {
  private readonly blogService = inject(BlogService);

  readonly searchControl = new FormControl('', { nonNullable: true });

  // Clean code: o componente descreve o fluxo da tela; a regra de busca fica no BlogService.
  // startWith entrega uma lista inicial antes do usuario digitar.
  private readonly searchTerm$ = this.searchControl.valueChanges.pipe(
    startWith(this.searchControl.value),
    debounceTime(250),
    distinctUntilChanged()
  );

  readonly posts$ = this.blogService.filterPostsByTitle(this.searchTerm$);

  readonly vm$ = combineLatest({
    posts: this.posts$,
    categories: this.blogService.getCategorySummary(),
    totalPosts: this.blogService.getPosts().pipe(map((posts) => posts.length)),
    featuredPost: this.blogService.getPosts().pipe(map((posts) => posts[0] ?? null))
  });
}

import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, of, shareReplay, startWith, switchMap } from 'rxjs';

import { Post } from '../../models/post.model';
import { BlogService } from '../../services/blog.service';

interface PostDetailViewModel {
  readonly post: Post | null;
  readonly isMissing: boolean;
}

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './post-detail.component.html'
})
export class PostDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly blogService = inject(BlogService);

  // Boa pratica: ActivatedRoute vira stream e switchMap busca o post quando a rota muda.
  // O componente nao guarda copia mutavel do post, deixando a tela previsivel.
  readonly vm$ = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    switchMap((id) => {
      if (!Number.isInteger(id) || id <= 0) {
        return of<PostDetailViewModel>({ post: null, isMissing: true });
      }

      return this.blogService.getPostById(id).pipe(
        map((post) => ({
          post: post ?? null,
          isMissing: !post
        }))
      );
    }),
    startWith({ post: null, isMissing: false }),
    shareReplay({ bufferSize: 1, refCount: true })
  );
}

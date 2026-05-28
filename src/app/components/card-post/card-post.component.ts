import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Post } from '../../models/post.model';

@Component({
  selector: 'app-card-post',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './card-post.component.html'
})
export class CardPostComponent {
  @Input({ required: true }) post!: Post;
}

import { DatePipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CategorySummary, Post } from '../../models/post.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent {
  @Input({ required: true }) categories: readonly CategorySummary[] = [];
  @Input({ required: true }) totalPosts = 0;
  @Input() featuredPost: Post | null = null;
}

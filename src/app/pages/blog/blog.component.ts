import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-blog',
  imports: [],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.scss',
})
export class BlogComponent {
  // router = inject(Router);
  // createBlogPost() {
  //   this.router.navigateByUrl('blog/create-blog');
  // }
}

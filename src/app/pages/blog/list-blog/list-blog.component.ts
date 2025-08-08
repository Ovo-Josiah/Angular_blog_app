import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  BlogServiceService,
  IApiResponse,
} from '../service/blog-service.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-list-blog',
  imports: [RouterLink],
  templateUrl: './list-blog.component.html',
  styleUrl: './list-blog.component.scss',
})
export class ListBlogComponent implements OnInit {
  router = inject(Router);

  masterSrv = inject(BlogServiceService);
  blogs: any[] = [];

  blogForm: FormGroup = new FormGroup({
    title: new FormControl('', [Validators.required]),
    author: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required]),
    content: new FormControl('', [Validators.required]),
  });

  ngOnInit(): void {
    this.getPost();
  }

  getPost() {
    this.masterSrv.getPost().subscribe((res: IApiResponse) => {
      if (res.status === 200) {
        this.blogs = res.data;
        console.log(this.blogs);
      } else {
        alert('Something Went Wrong');
      }
      console.log(this.blogs);
    });
  }
  // getPost() {
  //   this.masterSrv.getBlog().subscribe((res: any) => {
  //     this.blogs = res;
  //   });
  // }

  onDelte(blog: any) {
    const res = confirm('Are you Sure You want to delete this?');
    if (res) {
      this.masterSrv.deleteBlog(blog.id).subscribe((res) => {
        alert('Post deleted');
        this.getPost();
      });

      this.getPost();
    }
  }

  createBlogPost() {
    this.router.navigateByUrl('blog/create');
  }
}

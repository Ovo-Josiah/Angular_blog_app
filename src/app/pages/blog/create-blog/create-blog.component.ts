import { Component, inject } from '@angular/core';
import { QuillModule } from 'ngx-quill';
import { MatFormFieldModule, MatFormField } from '@angular/material/form-field';
import {} from '@angular/material';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {} from '@angular/material/';
import {
  FormControl,
  FormGroup,
  NgModel,
  ReactiveFormsModule,
  FormsModule,
  Validators,
} from '@angular/forms';
import {
  BlogServiceService,
  IApiResponse,
} from '../service/blog-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-blog',
  imports: [
    ReactiveFormsModule,
    QuillModule,
    MatFormFieldModule,
    MatFormField,
    MatInputModule,
    MatSelectModule,
  ],
  templateUrl: './create-blog.component.html',
  styleUrl: './create-blog.component.scss',
})
export class CreateBlogComponent {
  placeholder: string = 'Josiah Ovo';
  router = inject(Router);

  selectedFile: File | null = null;

  blogForm: FormGroup = new FormGroup({
    title: new FormControl('', [Validators.required]),
    published: new FormControl('', [Validators.required]),
    content: new FormControl('', [Validators.required]),
    image: new FormControl(null),
  });
  imageUrl: string = '';
  constructor() {}
  masteeSrv = inject(BlogServiceService);
  blog: any[] = [];
  getPost() {
    this.masteeSrv.getPost().subscribe((res: IApiResponse) => {
      this.blog = res.data;
      console.log(this.blog);
    });
  }
  onCreateBlog() {
    const isValid = this.blogForm.valid;
    const formData = new FormData();
    formData.append('title', this.blogForm.get('title')?.value);
    formData.append('published', this.blogForm.get('published')?.value);
    formData.append('content', this.blogForm.get('content')?.value);
    if (this.selectedFile != null) {
      formData.append('image', this.selectedFile);
    }
    this.masteeSrv.postBlog(formData).subscribe((res: any) => {
      alert('Blog Post Created');
      this.blogForm.reset();
      this.getPost();
      this.router.navigateByUrl('blog/list');
    });
    console.log(formData);
  }

  onFileChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.selectedFile = file;
      this.blogForm.patchValue({ image: file });
    }
  }
}

export interface IBlog {
  title: string;
  pubStatus: string;
  content: string;
  image: string;
}

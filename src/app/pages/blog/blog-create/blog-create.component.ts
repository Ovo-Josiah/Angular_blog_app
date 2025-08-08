import {
  Component,
  inject,
  input,
  linkedSignal,
  resource,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BlogServiceService } from '../service/blog-service.service';
import { lastValueFrom } from 'rxjs';

import { Router } from '@angular/router';

@Component({
  selector: 'app-blog-create',
  imports: [FormsModule],
  template: `
    <div class="row">
      <div class="col-md-8 offset-2">
        <div class="blog-form-card">
          <div class="form-container">
            <div class="form-head">
              <h3 class="form-title">Edit Blog Post</h3>
            </div>
            <div class="form-body">
              <form (ngSubmit)="onSave()">
                <div class="form-content">
                  <label for="title" class="form-title">Blog Title</label>
                  <input
                    type="text"
                    class="form-input"
                    name="title"
                    [(ngModel)]="title"
                  />
                </div>
                <div class="form-content">
                  <label for="publish" class="form-title"
                    >Published Status</label
                  >
                  <select [(ngModel)]="published" name="published">
                    <option value="published">Published</option>
                    <option value="Unpublished">Unpublished</option>
                  </select>
                </div>

                <div class="form-content">
                  <input
                    type="file"
                    (change)="onFileChange($event)"
                    class="file-input"
                    accept="image/*"
                  />
                </div>

                <div class="form-content">
                  <label for="content" class="form-title">Blog Content</label>
                  <textarea
                    name="content"
                    class="text-style"
                    [(ngModel)]="content"
                  ></textarea>
                </div>
                <div class="btn-div">
                  <button type="submit" class="btn-create">Save Edit</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    .blog-form-card{
      padding: 1rem .2rem;

      .form-container{
          background: #fefefe;
          border-radius: 15px;

          .form-head{
              background:#263238;
              border-top-right-radius: 15px;
              border-top-left-radius: 15px;
              text-align: center;
              padding: 1rem 1.25rem;
              color: white;
          }

          .form-body{
              padding: 1rem 1.75rem 3rem;

              .form-content{
                  display: flex;
                  flex-direction: column;
                  width: 100%;
                  margin-bottom: 1rem;

                  .err-text{
                      font-size: 14px;
                  }

                  .form-title{
                      font-weight: bold;
                      margin-bottom: 0.75rem;
                      font-size: 1rem;
                      color: #666;
                      display: block;
                  }

                  .form-input{
                      padding: 0.4rem 0.75rem;
                      border: #666 1px solid;
                      border-radius: 5px;
                  }

                  .form-input:focus,
                  .text-style:focus{
                      outline-color: #666;
                  }

                  .text-style{
                      height: 200px;
                      padding: 0.4rem 0.75rem;
                      border-radius: 5px;
                  }

              }

              .btn-div{
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                  justify-content: end;
                  margin-top: 2rem;

                  .btn-create{
                      display: block;
                      width: 100%;
                      padding: 0.5rem 0.754rem;
                      border: none;
                      border-radius: 5px;
                      background-color: #263238;
                      color: white;
                      margin-bottom: 1rem;
                  }

                  .btn-create:hover,
                  .btn-create2:hover{
                      // background-color: #3c5663;
                      background-color: black;
                  }

                  .btn-create2{
                      display: inline-block;
                      padding: 0.5rem 0.754rem;
                      border: none;
                      border-radius: 5px;
                      background-color: #879da8;
                      color: white;
                      width: 100%;
                  }
              }

          }
      }
  }`,
})
export class BlogCreateComponent {
  apiService = inject(BlogServiceService);
  router = inject(Router);

  selectedFile: File | null = null;

  id = input.required<string>();

  blog: any[] = [];

  blogResource = resource({
    request: this.id,
    loader: ({ request: id }) =>
      lastValueFrom(this.apiService.getSingleBlog(id)),

    // loader: ({ request: id }) => this.apiService.getSingleBlog(id),
  });

  title = linkedSignal(() => this.blogResource.value()?.title ?? '');
  published = linkedSignal(() => this.blogResource.value()?.pubStatus ?? '');
  content = linkedSignal(() => this.blogResource.value()?.content ?? '');
  image = linkedSignal(() => this.blogResource.value()?.image ?? '');

  getSingle(id: any) {
    this.apiService.getSingleBlog(id).subscribe((res: any) => {
      console.log(res);
    });
  }

  getPost() {
    this.apiService.getPost().subscribe((res: any) => {
      this.blog = res;
      console.log(this.blog);
    });
  }

  onSave() {
    const formData = new FormData();
    formData.append('id', this.id());
    formData.append('title', this.title());
    formData.append('published', this.published());
    formData.append('content', this.content());
    if (this.selectedFile != null) {
      formData.append('image', this.selectedFile);
    }

    this.apiService.updatelog(formData).subscribe((res: any) => {
      alert('Updated Successfully');
      this.getPost();
      this.router.navigateByUrl('blog/list');
    });
  }

  onFileChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.selectedFile = file;
      this.image.set('');
    }
  }
}

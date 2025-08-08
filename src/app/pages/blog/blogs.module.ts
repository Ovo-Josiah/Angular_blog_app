import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BlogsRoutingModule } from './blogs-routing.module';
import { BlogComponent } from './blog.component';
import { CreateBlogComponent } from './create-blog/create-blog.component';
import { ListBlogComponent } from './list-blog/list-blog.component';
import { BlogCreateComponent } from './blog-create/blog-create.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    BlogsRoutingModule,
    BlogComponent,
    CreateBlogComponent,
    ListBlogComponent,
    BlogCreateComponent,
  ],
})
export class BlogsModule {}

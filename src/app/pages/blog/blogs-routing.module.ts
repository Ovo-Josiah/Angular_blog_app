import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateBlogComponent } from './create-blog/create-blog.component';
import { ListBlogComponent } from './list-blog/list-blog.component';
import { BlogCreateComponent } from './blog-create/blog-create.component';

const routes: Routes = [
  {
    path: 'create',
    component: CreateBlogComponent,
  },
  {
    path: 'list',
    component: ListBlogComponent,
  },
  {
    path: 'edit/:id',
    component: BlogCreateComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BlogsRoutingModule {}

import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { LayoutComponent } from './pages/layout/layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { BlogComponent } from './pages/blog/blog.component';
import { FeaturesComponent } from './pages/features/features.component';
import { createComponent } from '@angular/core';
import { CreateBlogComponent } from './pages/blog/create-blog/create-blog.component';
import { BlogCreateComponent } from './pages/blog/blog-create/blog-create.component';
import { authGuard } from './auth.guard';
import { ListBlogComponent } from './pages/blog/list-blog/list-blog.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'blog',
        // component: ListBlogComponent,
        children: [
          {
            path: 'list',
            component: ListBlogComponent,
          },
          {
            path: 'create',
            component: CreateBlogComponent,
          },
        ],
      },
      // {
      //   path: 'blog',
      //   loadChildren: () =>
      //     import('./pages/blog/blogs.module').then((m) => m.BlogsModule),
      // },

      {
        path: 'features',
        component: FeaturesComponent,
      },
      {
        path: 'blog/edit/:id',
        component: BlogCreateComponent,
      },
    ],
  },
];

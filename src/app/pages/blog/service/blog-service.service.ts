import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IBlog } from '../create-blog/create-blog.component';
import { catchError, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BlogServiceService {
  http = inject(HttpClient);

  apiUrl = 'http://localhost:8000/api/blog/';

  constructor() {}

  getPost(): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(`${this.apiUrl}list/`);
  }

  deleteBlog(id: any) {
    const apiUrl = `${this.apiUrl}delete/${id}`;
    return this.http.delete(apiUrl);
  }

  postBlog(obj: any) {
    return this.http.post(`${this.apiUrl}create/`, obj);
  }

  updatelog(obj: any) {
    const apiUrl = `${this.apiUrl}update/${obj.get('id')}/`;
    return this.http.put(apiUrl, obj);
  }

  getSingleBlog(id: string): Observable<IBlog> {
    const apiUrl = `${this.apiUrl}edit/${id}`;
    return this.http.get<IBlog>(apiUrl);
  }
}

export interface IApiResponse {
  status: number;
  message: string;
  data: any;
}

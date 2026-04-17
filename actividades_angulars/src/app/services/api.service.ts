import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private URL = 'https://jsonplaceholder.typicode.com/comments';

  constructor(private http: HttpClient) {}

  getComentarios(): Observable<any> {
    return this.http.get(this.URL);
  }

  addComentario(data: any): Observable<any> {
    return this.http.post(this.URL, data);
  }
}
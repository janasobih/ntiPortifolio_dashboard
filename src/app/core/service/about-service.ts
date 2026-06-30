import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IAbout } from '../model/about.model';

@Injectable({
  providedIn: 'root',
})
export class AboutService {
  constructor(private http: HttpClient) {}

  private apiURL = 'http://localhost:3000/about';

  getAbout() {
    return this.http.get<any[]>(this.apiURL);
  }

  addAbout(data: any) {
    return this.http.post(this.apiURL, data);
  }

  updateItem(id: string, data: any) {
    return this.http.put(`${this.apiURL}/${id}`, data);
  }

  deleteItem(id: string) {
    return this.http.delete(`${this.apiURL}/${id}`);
  }
}

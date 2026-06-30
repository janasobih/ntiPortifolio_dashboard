import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IHome } from '../model/home.model';

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  constructor(private http: HttpClient) {}

  private apiURL = 'http://localhost:3000/home';

  getHome() {
    return this.http.get<IHome>(this.apiURL);
  }

  addHome(data: any) {
    return this.http.post<IHome>(this.apiURL, data);
  }

  updateHome(data: any) {
    return this.http.put<IHome>(this.apiURL, data);
  }
}

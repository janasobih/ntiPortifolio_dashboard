import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IContact } from '../model/contact.model';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  constructor(private http: HttpClient) {}

  private apiURL = 'http://localhost:3000/contact';

  getContact() {
    return this.http.get<IContact[]>(this.apiURL);
  }

  addContact(data: any) {
    return this.http.post<IContact>(this.apiURL, data);
  }

  updateContact(id: string, data: IContact) {
    return this.http.patch<IContact>(`${this.apiURL}/${id}`, data);
  }

  deleteContact(id: string) {
    return this.http.delete(`${this.apiURL}/${id}`);
  }
}

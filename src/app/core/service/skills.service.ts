import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ISkill } from '../model/skills.model';

@Injectable({
  providedIn: 'root',
})
export class SkillsService {
  private apiURL = 'http://localhost:3000/skills';

  constructor(private http: HttpClient) {}

  getSkills() {
    return this.http.get<ISkill[]>(this.apiURL);
  }

  addSkill(data: any) {
    return this.http.post(this.apiURL, data);
  }

  deleteSkill(id: string) {
    return this.http.delete(`${this.apiURL}/${id}`);
  }
}

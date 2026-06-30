
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ISkill } from '../models/iskill';

@Injectable({
  providedIn: 'root'
})
export class SkillService {

  constructor(private _http: HttpClient) { }

  private apiURL = "http://localhost:5000/skills";

  getSkills() {
    return this._http.get<ISkill[]>(this.apiURL);
  }

  getSkillById(id: string) {
    return this._http.get<ISkill>(`${this.apiURL}/${id}`);
  }

  addSkill(data: ISkill) {
    return this._http.post<ISkill>(this.apiURL, data);
  }

  updateSkill(id: string, data: ISkill) {
    return this._http.put<ISkill>(`${this.apiURL}/${id}`, data);
  }

  deleteSkill(id: string) {
    return this._http.delete<ISkill>(`${this.apiURL}/${id}`);
  }

}



import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IProject } from '../models/iproject';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  constructor(private _http: HttpClient) { }

  private apiURL = "http://localhost:5000/project";

  getProjects() {
    return this._http.get<IProject[]>(this.apiURL);
  }

  getProjectById(id: string) {
    return this._http.get<IProject>(`${this.apiURL}/${id}`);
  }

  addProject(data: IProject) {
    return this._http.post<IProject>(this.apiURL, data);
  }

  updateProject(id: string, data: IProject) {
    return this._http.put<IProject>(`${this.apiURL}/${id}`, data);
  }

  deleteProject(id: string) {
    return this._http.delete<IProject>(`${this.apiURL}/${id}`);
  }

}


import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ICV } from '../models/icv';

@Injectable({
  providedIn: 'root'
})
export class CvService {

  constructor(private _http: HttpClient) { }

  private apiURL = "http://localhost:5000/cv";

  getCV() {
    return this._http.get<ICV[]>(this.apiURL);
  }

  getCVById(id: string) {
    return this._http.get<ICV>(`${this.apiURL}/${id}`);
  }

  addCV(data: ICV) {
    return this._http.post<ICV>(this.apiURL, data);
  }

  updateCV(id: string, data: ICV) {
    return this._http.put<ICV>(`${this.apiURL}/${id}`, data);
  }

  deleteCV(id: string) {
    return this._http.delete<ICV>(`${this.apiURL}/${id}`);
  }

}
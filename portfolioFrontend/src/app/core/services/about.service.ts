
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IAbout } from '../models/iabout';

@Injectable({
  providedIn: 'root'
})
export class AboutService {

  constructor(private _http: HttpClient) { }

  private apiURL = "http://localhost:5000/about";

  getAbout() {
    return this._http.get<IAbout[]>(this.apiURL);
  }

  getAboutById(id: string) {
    return this._http.get<IAbout>(`${this.apiURL}/${id}`);
  }

  addAbout(data: IAbout) {
    return this._http.post<IAbout>(this.apiURL, data);
  }

  updateAbout(id: string, data: IAbout) {
    return this._http.put<IAbout>(`${this.apiURL}/${id}`, data);
  }

 deleteAbout(id: string) {
  return this._http.delete<IAbout>(`${this.apiURL}/${id}`);
}

}

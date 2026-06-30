
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ICertificate } from '../models/icertificate';

@Injectable({
  providedIn: 'root'
})
export class CertificateService {

  constructor(private _http: HttpClient) { }

  private apiURL = "http://localhost:5000/certificate";

  getCertificates() {
    return this._http.get<ICertificate[]>(this.apiURL);
  }

  getCertificateById(id: string) {
    return this._http.get<ICertificate>(`${this.apiURL}/${id}`);
  }

  addCertificate(data: ICertificate) {
    return this._http.post<ICertificate>(this.apiURL, data);
  }

  updateCertificate(id: string, data: ICertificate) {
    return this._http.put<ICertificate>(`${this.apiURL}/${id}`, data);
  }

  deleteCertificate(id: string) {
    return this._http.delete<ICertificate>(`${this.apiURL}/${id}`);
  }

}
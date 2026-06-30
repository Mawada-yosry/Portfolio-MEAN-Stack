import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IMessage } from '../models/imessage';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  constructor(private _http: HttpClient) { }

  private apiURL = "http://localhost:5000/message";

  getMessages() {
    return this._http.get<IMessage[]>(this.apiURL);
  }

  getMessageById(id: string) {
    return this._http.get<IMessage>(`${this.apiURL}/${id}`);
  }

  addMessage(data: IMessage) {
    return this._http.post<IMessage>(this.apiURL, data);
  }

  updateMessage(id: string, data: IMessage) {
    return this._http.put<IMessage>(`${this.apiURL}/${id}`, data);
  }

  deleteMessage(id: string) {
    return this._http.delete<IMessage>(`${this.apiURL}/${id}`);
  }

}


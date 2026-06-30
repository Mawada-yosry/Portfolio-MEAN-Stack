import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageService } from '../../core/services/message.service';
import { IMessage } from '../../core/models/imessage';

@Component({
  selector: 'app-messages',
  imports: [CommonModule],
  templateUrl: './messages.html',
  styleUrl: './messages.css'
})
export class Messages implements OnInit {

  messages: IMessage[] = [];

  constructor(private _messageService: MessageService) { }

  ngOnInit(): void {
    this.getMessages();
  }

  getMessages() {

    this._messageService.getMessages().subscribe({

      next: (res) => {

        this.messages = res;

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  deleteMessage(id: string): void {

    this._messageService.deleteMessage(id).subscribe({

      next: () => {

        this.getMessages();

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

}
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from '../../core/services/message.service';
import { IMessage } from '../../core/models/imessage';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  constructor(private _messageService: MessageService) {}

  messageForm = new FormGroup({

    name: new FormControl('', Validators.required),

    email: new FormControl('', [Validators.required, Validators.email]),

    subject: new FormControl('', Validators.required),

    message: new FormControl('', Validators.required)

  });

  sendMessage() {

    if (this.messageForm.valid) {

      this._messageService.addMessage(this.messageForm.value as IMessage).subscribe({

        next: (res) => {

          console.log(res);

          this.messageForm.reset();

          alert('Message Sent Successfully');

        },

        error: (err) => {

          console.log(err);

        }

      });

    }

  }

}
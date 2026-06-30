import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AboutService } from '../../core/services/about.service';
import { IAbout } from '../../core/models/iabout';

@Component({
  selector: 'app-add-about',
  imports: [ReactiveFormsModule],
  templateUrl: './add-about.html',
  styleUrl: './add-about.css'
})
export class AddAbout {

  constructor(
    private _aboutService: AboutService,
    private _router: Router
  ) {}

  aboutForm = new FormGroup({

    name: new FormControl('', Validators.required),

    title: new FormControl('', Validators.required),

    description: new FormControl('', Validators.required),

    image: new FormControl('', Validators.required)

  });

  addAbout() {

    if (this.aboutForm.valid) {

      this._aboutService.addAbout(this.aboutForm.value as IAbout).subscribe({

        next: (res) => {
          this._router.navigate(['/dashboard/about']);
        },
        error: (err) => {
          console.log(err);
          alert('Error adding item. Check console.');
        }

      });

    } else {
      alert('Please fill all required fields!');
    }

  }

}
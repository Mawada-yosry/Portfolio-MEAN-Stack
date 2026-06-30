import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CvService } from '../../core/services/cv.service';
import { ICV } from '../../core/models/icv';

@Component({
  selector: 'app-add-cv',
  imports: [ReactiveFormsModule],
  templateUrl: './add-cv.html',
  styleUrl: './add-cv.css',
})
export class AddCv {

  constructor(
    private _cvService: CvService,
    private _router: Router
  ) {}

  cvForm = new FormGroup({

    fileName: new FormControl('', Validators.required),

    fileURL: new FormControl('', Validators.required)

  });

  addCV() {

    if (this.cvForm.valid) {

      this._cvService.addCV(this.cvForm.value as ICV).subscribe({

        next: (res) => {
          this._router.navigate(['/dashboard/cv']);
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

import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CvService } from '../../core/services/cv.service';
import { ICV } from '../../core/models/icv';

@Component({
  selector: 'app-edit-cv',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-cv.html',
  styleUrl: './edit-cv.css'
})
export class EditCv implements OnInit {

  id: string = '';

  cvForm = new FormGroup({

    fileName: new FormControl('', Validators.required),

    fileURL: new FormControl('', Validators.required)

  });

  constructor(
    private _cvService: CvService,
    private _activatedRoute: ActivatedRoute,
    private _router: Router
  ) { }

  ngOnInit(): void {

    this.id = this._activatedRoute.snapshot.params['id'];

    this.getCVById();

  }

  getCVById() {

    this._cvService.getCVById(this.id).subscribe({

      next: (res) => {

        this.cvForm.patchValue({

          fileName: res.fileName,

          fileURL: res.fileURL

        });

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  updateCV() {

    if (this.cvForm.valid) {

      this._cvService.updateCV(this.id, this.cvForm.value as ICV).subscribe({

        next: () => {

          this._router.navigate(['/dashboard/cv']);

        },

        error: (err) => {

          console.log(err);

        }

      });

    }

  }

}

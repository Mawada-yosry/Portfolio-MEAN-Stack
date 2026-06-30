import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AboutService } from '../../core/services/about.service';
import { IAbout } from '../../core/models/iabout';

@Component({
  selector: 'app-edit-about',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-about.html',
  styleUrl: './edit-about.css'
})
export class EditAbout implements OnInit {

  id: string = '';

  aboutForm = new FormGroup({

    name: new FormControl('', Validators.required),

    title: new FormControl('', Validators.required),

    description: new FormControl('', Validators.required),

    image: new FormControl('', Validators.required)

  });

  constructor(
    private _aboutService: AboutService,
    private _activatedRoute: ActivatedRoute,
    private _router: Router
  ) { }

  ngOnInit(): void {

    this.id = this._activatedRoute.snapshot.params['id'];

    this.getAboutById();

  }

  getAboutById() {

    this._aboutService.getAboutById(this.id).subscribe({

      next: (res) => {

        this.aboutForm.patchValue({

          name: res.name,

          title: res.title,

          description: res.description,

          image: res.image

        });

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  updateAbout() {

    if (this.aboutForm.valid) {

      this._aboutService.updateAbout(this.id, this.aboutForm.value as IAbout).subscribe({

        next: () => {

          this._router.navigate(['/dashboard/about']);

        },

        error: (err) => {

          console.log(err);

        }

      });

    }

  }

}
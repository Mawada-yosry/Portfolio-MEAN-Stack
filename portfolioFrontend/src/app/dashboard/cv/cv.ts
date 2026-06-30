import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CvService } from '../../core/services/cv.service';
import { ICV } from '../../core/models/icv';

@Component({
  selector: 'app-cv',
  imports: [CommonModule, RouterLink],
  templateUrl: './cv.html',
  styleUrl: './cv.css'
})
export class Cv implements OnInit {

  cvs: ICV[] = [];

  constructor(
    private _cvService: CvService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.getCV();
  }

  getCV() {

    this._cvService.getCV().subscribe({

      next: (res) => {

        this.cvs = res;

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  deleteCV(id: string): void {

    this._cvService.deleteCV(id).subscribe({

      next: () => {

        this.getCV();

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  editCV(id: string): void {

    this._router.navigate(['/dashboard/edit-cv', id]);

  }

}
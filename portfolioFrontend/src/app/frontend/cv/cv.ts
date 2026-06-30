import { Component, OnInit } from '@angular/core';
import { ICV } from '../../core/models/icv';
import { CvService } from '../../core/services/cv.service';

@Component({
  selector: 'app-cv',
  imports: [],
  templateUrl: './cv.html',
  styleUrl: './cv.css'
})
export class Cv implements OnInit {

  cvs: ICV[] = [];

  constructor(private _cvService: CvService) { }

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

}
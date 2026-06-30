import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutService } from '../../core/services/about.service';
import { IAbout } from '../../core/models/iabout';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [CommonModule, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About implements OnInit {

  abouts: IAbout[] = [];

  constructor(
    private _aboutService: AboutService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.getAbout();
  }

  getAbout() {

    this._aboutService.getAbout().subscribe({

      next: (res) => {

        this.abouts = res;

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  deleteAbout(id: string): void {

    this._aboutService.deleteAbout(id).subscribe({

      next: () => {

        this.getAbout();

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  editAbout(id: string): void {

    this._router.navigate(['/dashboard/edit-about', id]);

  }

}
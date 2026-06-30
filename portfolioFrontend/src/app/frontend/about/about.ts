import { Component, OnInit } from '@angular/core';
import { IAbout } from '../../core/models/iabout';
import { AboutService } from '../../core/services/about.service';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About implements OnInit {

  abouts:IAbout[]=[];

  constructor(private _AboutService:AboutService){}

  ngOnInit(): void {

    this.getAbout();

  }

  getAbout(){

    this._AboutService.getAbout().subscribe({

      next:(res)=>{

        this.abouts=res;

      },

      error:(err)=>{

        console.log(err);

      }

    })

  }

}
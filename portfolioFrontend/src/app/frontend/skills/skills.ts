import { Component, OnInit } from '@angular/core';
import { SkillService } from '../../core/services/skill.service';
import { ISkill } from '../../core/models/iskill';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills implements OnInit {

  skills: ISkill[] = [];

  constructor(private _skillService: SkillService) { }

  ngOnInit(): void {
    this.getSkills();
  }

  getSkills() {

    this._skillService.getSkills().subscribe({

      next: (res) => {

        this.skills = res;

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

}
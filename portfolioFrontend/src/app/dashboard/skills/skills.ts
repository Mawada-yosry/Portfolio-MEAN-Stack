import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SkillService } from '../../core/services/skill.service';
import { ISkill } from '../../core/models/iskill';

@Component({
  selector: 'app-skills',
  imports: [CommonModule, RouterLink],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills implements OnInit {

  skills: ISkill[] = [];

  constructor(
    private _skillService: SkillService,
    private _router: Router
  ) { }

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

  deleteSkill(id: string): void {

    this._skillService.deleteSkill(id).subscribe({

      next: () => {

        this.getSkills();

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  editSkill(id: string): void {

    this._router.navigate(['/dashboard/edit-skill', id]);

  }

}
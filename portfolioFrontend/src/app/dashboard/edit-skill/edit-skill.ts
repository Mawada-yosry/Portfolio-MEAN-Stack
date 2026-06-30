import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SkillService } from '../../core/services/skill.service';
import { ISkill } from '../../core/models/iskill';

@Component({
  selector: 'app-edit-skill',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-skill.html',
  styleUrl: './edit-skill.css'
})
export class EditSkill implements OnInit {

  id: string = '';

  skillForm = new FormGroup({

    name: new FormControl('', Validators.required),

    percentage: new FormControl('', Validators.required)

  });

  constructor(
    private _skillService: SkillService,
    private _activatedRoute: ActivatedRoute,
    private _router: Router
  ) { }

  ngOnInit(): void {

    this.id = this._activatedRoute.snapshot.params['id'];

    this.getSkillById();

  }

  getSkillById() {

    this._skillService.getSkillById(this.id).subscribe({

      next: (res) => {

        this.skillForm.patchValue({

          name: res.name,

          percentage: res.percentage.toString()

        });

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  updateSkill() {

    if (this.skillForm.valid) {

      const data = {
        name: this.skillForm.value.name!,
        percentage: Number(this.skillForm.value.percentage)
      };

      this._skillService.updateSkill(this.id, data as ISkill).subscribe({

        next: () => {

          this._router.navigate(['/dashboard/skills']);

        },

        error: (err) => {

          console.log(err);

        }

      });

    }

  }

}

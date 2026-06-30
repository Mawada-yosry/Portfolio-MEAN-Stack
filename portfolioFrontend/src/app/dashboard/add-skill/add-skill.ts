import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SkillService } from '../../core/services/skill.service';
import { ISkill } from '../../core/models/iskill';

@Component({
  selector: 'app-add-skill',
  imports: [ReactiveFormsModule],
  templateUrl: './add-skill.html',
  styleUrl: './add-skill.css',
})
export class AddSkill {

  constructor(
    private _skillService: SkillService,
    private _router: Router
  ) {}

  skillForm = new FormGroup({

    name: new FormControl('', Validators.required),

    percentage: new FormControl('', Validators.required)

  });

  addSkill() {

    if (this.skillForm.valid) {

      const data = {
        name: this.skillForm.value.name!,
        percentage: Number(this.skillForm.value.percentage)
      };

      this._skillService.addSkill(data as ISkill).subscribe({

        next: (res) => {
          this._router.navigate(['/dashboard/skills']);
        },
        error: (err) => {
          console.log(err);
          alert('Error adding item. Check console.');
        }

      });

    } else {
      alert('Please fill all required fields! (Make sure percentage is a number)');
    }

  }

}

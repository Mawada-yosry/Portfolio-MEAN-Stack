import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProjectService } from '../../core/services/project.service';
import { IProject } from '../../core/models/iproject';

@Component({
  selector: 'app-add-project',
  imports: [ReactiveFormsModule],
  templateUrl: './add-project.html',
  styleUrl: './add-project.css',
})
export class AddProject {

  constructor(
    private _projectService: ProjectService,
    private _router: Router
  ) {}

  projectForm = new FormGroup({

    title: new FormControl('', Validators.required),

    description: new FormControl('', Validators.required),

    image: new FormControl('', Validators.required),

    githubLink: new FormControl('', Validators.required),

    liveLink: new FormControl('', Validators.required),

    technologies: new FormControl('', Validators.required)

  });

  addProject() {

    if (this.projectForm.valid) {

      const formValue: any = { ...this.projectForm.value };

      formValue.technologies = formValue.technologies.split(',').map((t: string) => t.trim());

      this._projectService.addProject(formValue as IProject).subscribe({

        next: (res) => {

          this._router.navigate(['/dashboard/projects']);

        },

        error: (err) => {

          console.log(err);
          alert('Error adding item. Check console.');

        }

      });

    } else {
      alert('Please fill all required fields!');
    }

  }

}

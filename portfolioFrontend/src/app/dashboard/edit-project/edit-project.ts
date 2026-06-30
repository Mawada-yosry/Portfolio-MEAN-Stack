import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectService } from '../../core/services/project.service';
import { IProject } from '../../core/models/iproject';

@Component({
  selector: 'app-edit-project',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-project.html',
  styleUrl: './edit-project.css'
})
export class EditProject implements OnInit {

  id: string = '';

  projectForm = new FormGroup({

    title: new FormControl('', Validators.required),

    description: new FormControl('', Validators.required),

    image: new FormControl('', Validators.required),

    githubLink: new FormControl('', Validators.required),

    liveLink: new FormControl('', Validators.required),

    technologies: new FormControl('', Validators.required)

  });

  constructor(
    private _projectService: ProjectService,
    private _activatedRoute: ActivatedRoute,
    private _router: Router
  ) { }

  ngOnInit(): void {

    this.id = this._activatedRoute.snapshot.params['id'];

    this.getProjectById();

  }

  getProjectById() {

    this._projectService.getProjectById(this.id).subscribe({

      next: (res) => {

        this.projectForm.patchValue({

          title: res.title,

          description: res.description,

          image: res.image,

          githubLink: res.githubLink,

          liveLink: res.liveLink,

          technologies: res.technologies.join(', ')

        });

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  updateProject() {

    if (this.projectForm.valid) {

      const formValue: any = { ...this.projectForm.value };

      formValue.technologies = formValue.technologies.split(',').map((t: string) => t.trim());

      this._projectService.updateProject(this.id, formValue as IProject).subscribe({

        next: () => {

          this._router.navigate(['/dashboard/projects']);

        },

        error: (err) => {

          console.log(err);

        }

      });

    }

  }

}

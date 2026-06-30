import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ProjectService } from '../../core/services/project.service';
import { IProject } from '../../core/models/iproject';

@Component({
  selector: 'app-projects',
  imports: [CommonModule, RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects implements OnInit {

  projects: IProject[] = [];

  constructor(
    private _projectService: ProjectService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.getProjects();
  }

  getProjects() {

    this._projectService.getProjects().subscribe({

      next: (res) => {

        this.projects = res;

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  deleteProject(id: string): void {

    this._projectService.deleteProject(id).subscribe({

      next: () => {

        this.getProjects();

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  editProject(id: string): void {

    this._router.navigate(['/dashboard/edit-project', id]);

  }

}
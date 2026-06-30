import { Component, OnInit } from '@angular/core';
import { IProject } from '../../core/models/iproject';
import { ProjectService } from '../../core/services/project.service';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects implements OnInit {

  projects: IProject[] = [];

  constructor(private _projectService: ProjectService) { }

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

}
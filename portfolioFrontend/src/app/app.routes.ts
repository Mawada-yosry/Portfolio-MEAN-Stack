import { Routes } from '@angular/router';

import { Frontend } from './frontend/frontend/frontend';

import { Home as FrontHome } from './frontend/home/home';
import { About as FrontAbout } from './frontend/about/about';
import { Skills as FrontSkills } from './frontend/skills/skills';
import { Projects as FrontProjects } from './frontend/projects/projects';
import { Certificates as FrontCertificates } from './frontend/certificates/certificates';
import { Cv as FrontCv } from './frontend/cv/cv';
import { Contact as FrontContact } from './frontend/contact/contact';

import { Dashboard } from './dashboard/dashboard/dashboard';

import { Home } from './dashboard/home/home';
import { About } from './dashboard/about/about';
import { Skills } from './dashboard/skills/skills';
import { Projects } from './dashboard/projects/projects';
import { Certificates } from './dashboard/certificates/certificates';
import { Cv } from './dashboard/cv/cv';
import { Messages } from './dashboard/messages/messages';
import { Login } from './dashboard/login/login';
import { AddAbout } from './dashboard/add-about/add-about';
import { AddSkill } from './dashboard/add-skill/add-skill';
import { AddProject } from './dashboard/add-project/add-project';
import { AddCertificate } from './dashboard/add-certificate/add-certificate';
import { AddCv } from './dashboard/add-cv/add-cv';
import { EditAbout } from './dashboard/edit-about/edit-about';
import { EditSkill } from './dashboard/edit-skill/edit-skill';
import { EditProject } from './dashboard/edit-project/edit-project';
import { EditCertificate } from './dashboard/edit-certificate/edit-certificate';
import { EditCv } from './dashboard/edit-cv/edit-cv';

import { NotFound } from './shared/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: Frontend,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: FrontHome },
      { path: 'about', component: FrontAbout },
      { path: 'skills', component: FrontSkills },
      { path: 'projects', component: FrontProjects },
      { path: 'certificates', component: FrontCertificates },
      { path: 'cv', component: FrontCv },
      { path: 'contact', component: FrontContact }
    ]
  },
  {
    path: 'dashboard',
    component: Dashboard,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'about', component: About },
      { path: 'skills', component: Skills },
      { path: 'projects', component: Projects },
      { path: 'certificates', component: Certificates },
      { path: 'cv', component: Cv },
      { path: 'messages', component: Messages },
      { path: 'login', component: Login },
      { path: 'add-about', component: AddAbout },
      { path: 'add-skill', component: AddSkill },
      { path: 'add-project', component: AddProject },
      { path: 'add-certificate', component: AddCertificate },
      { path: 'add-cv', component: AddCv },
      { path: 'edit-about/:id', component: EditAbout },
      { path: 'edit-skill/:id', component: EditSkill },
      { path: 'edit-project/:id', component: EditProject },
      { path: 'edit-certificate/:id', component: EditCertificate },
      { path: 'edit-cv/:id', component: EditCv },
    ]
  },
  {
    path: '**',
    component: NotFound
  }
];
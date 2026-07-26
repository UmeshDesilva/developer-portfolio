import { Component } from '@angular/core';

@Component({
  selector: 'app-project',
  imports: [],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project {
  projects = [
    { id: 1, name: 'E-commerce Platform', description: 'Full-stack e-commerce application', status: 'Completed' },
    { id: 2, name: 'Task Management API', description: 'REST API for task management', status: 'In Progress' },
    { id: 3, name: 'Mobile Weather App', description: 'React Native weather application', status: 'Completed' }
  ];
}

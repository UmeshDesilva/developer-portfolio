import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Profile } from './components/profile/profile';
import { Project } from './components/project/project';

@Component({
  selector: 'app-root',
  imports: [Profile, Project],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = "developer-portfolio";
}

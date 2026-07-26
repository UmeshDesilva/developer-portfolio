import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  name: string = "Umesh Desilva";
  role: string = "Full Stack Developer";
  location: string = "Sri Lanka";
  linkedinUrl: string = "https://www.linkedin.com/in/umesh-jayasekara/";
  githubUrl: string = "https://github.com/UmeshDesilva";
}

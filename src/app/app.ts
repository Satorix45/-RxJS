import { Component } from '@angular/core';
import { CoursesPageComponent } from './courses-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CoursesPageComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'rxjs-courses';
}
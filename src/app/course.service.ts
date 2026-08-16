import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Course } from './course.model';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private courses: Course[] = [
    { id: 1, title: 'Основи Web Design', category: 'Frontend', duration: '10h' },
    { id: 2, title: 'Angular та RxJS для профі', category: 'Frontend', duration: '15h' },
    { id: 3, title: 'Програмування на C#', category: 'Backend', duration: '20h' },
    { id: 4, title: 'Python для Data Science', category: 'Data Science', duration: '12h' },
    { id: 5, title: 'HTML/CSS: Створення сайтів', category: 'Design', duration: '8h' }
  ];

  searchCourses(searchTerm: string): Observable<Course[]> {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return of(this.courses).pipe(delay(300));
    return of(this.courses.filter(c => c.title.toLowerCase().includes(term))).pipe(delay(300));
  }
}
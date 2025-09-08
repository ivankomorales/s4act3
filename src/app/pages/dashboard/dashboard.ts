import { Component, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, map } from 'rxjs';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [AsyncPipe, RouterLink],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class DashboardComponent implements OnInit {
  posts$!: Observable<{id:number; title:string}[]>;
  errorMsg = '';

  constructor(private http: HttpClient, public auth: AuthService) {}

  ngOnInit(): void {
    this.posts$ = this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts').pipe(
      map(list => list.slice(0,6).map(p => ({ id: p.id, title: (p.title as string).toUpperCase() }))),
      catchError(err => { this.errorMsg = 'No se pudo cargar la información.'; return of([]); })
    );
  }

  logout(){ this.auth.logout(); }
}

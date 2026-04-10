import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../types/Task';
import { environment } from '../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class TaskService {

  private http = inject(HttpClient)

  getTasks(): Observable<Task[]>{
    return this.http.get<Task[]>(environment.TaskService.getTasks)
  } 

}

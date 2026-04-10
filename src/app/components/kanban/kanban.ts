import { Component, inject, OnInit } from '@angular/core';
import { KanbanColumn } from './kanban-column/kanban-column';
import { KanbanTask } from './kanban-task/kanban-task';
import { TaskService } from '../../service/task-service';
import { forkJoin, mergeMap } from 'rxjs';
import { CommonStore } from '../../store/CommonStore';

@Component({
  selector: 'app-kanban',
  imports: [KanbanColumn],
  templateUrl: './kanban.html',
  styleUrl: './kanban.scss',
})
export class Kanban implements OnInit{ 
  readonly store = inject(CommonStore)
 
  ngOnInit(): void {
    this.store.taskData()
    //console.log('result1', this.store.tasks())
  }
}

import { Component, inject, input, Input, signal } from '@angular/core';
import { KanbanTask } from '../kanban-task/kanban-task';
import { CommonStore } from '../../../store/CommonStore';
import { Task } from '../../../types/Task';
import { TaskService } from '../../../service/task-service';


@Component({
  selector: 'app-kanban-column',
  imports: [KanbanTask],
  templateUrl: './kanban-column.html',
  styleUrl: './kanban-column.scss',
})
export class KanbanColumn {
  @Input() status: string | undefined; 
  readonly store = inject(CommonStore);
  //taskService = inject(TaskService)
  tasks = signal<Task[]>([]);

  constructor() {
    //this.tasks.set( this.store.tasks().filter((item)=> item.status === this.status) )
    //this.taskService.getTasks().subscribe( (items) => this.tasks.set(items))
    console.log(this.tasks)
  }

   
}

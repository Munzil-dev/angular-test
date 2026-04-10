import { DatePipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Task } from '../../../types/Task';
import { ImageUrlPipe } from '../../../pipes/image-url.pipe';

@Component({
  selector: 'app-kanban-task',
  imports: [DatePipe, ImageUrlPipe],
  templateUrl: './kanban-task.html',
  styleUrl: './kanban-task.scss',
})
export class KanbanTask {

  @Input() task: Task | undefined;
  taskDate = new Date() 
  imageName = 'magistr.png'
  getInWork() {
    console.log('В работе')
  }
}

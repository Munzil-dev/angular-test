import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Sidebar } from './components/sidebar/sidebar';
import { Kanban } from './components/kanban/kanban';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, 
    Header, 
    Sidebar,
    Kanban
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-app');
}

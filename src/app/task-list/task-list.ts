import {Component, inject, signal} from '@angular/core';
import { FormsModule} from '@angular/forms';
import {Task, taskInterface} from '../task';
import {RouterLink} from '@angular/router';


@Component({
  selector: 'app-task-list',
  imports: [FormsModule, RouterLink],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  protected newTask = signal('');
  protected taskService: Task = inject(Task);
  protected tasks: taskInterface[];
  constructor() {
    this.taskService.setLocalStorage();
    this.tasks = this.taskService.getTasks();
  }

  addTask(){
    this.taskService.addTask(this.newTask())
    this.newTask.set('');
    this.tasks = this.taskService.getTasks();
  }

  delTask(id: number) {
    this.taskService.delTask(id);
    this.tasks = this.taskService.getTasks();
  }

  changeState(id: number) {
    this.taskService.changeState(id);
    this.tasks = this.taskService.getTasks();
  }
}

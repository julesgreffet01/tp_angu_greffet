import {Component, inject, signal} from '@angular/core';
import { FormsModule} from '@angular/forms';
import {Task, taskInterface} from '../../services/task';
import {Router, RouterLink} from '@angular/router';
import {handleBack, setback} from '../../utils/backPage';


@Component({
  selector: 'app-task-list',
  imports: [FormsModule, RouterLink],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  protected newTaskName = signal('');
  protected newDescription = signal('');
  protected taskService: Task = inject(Task);
  protected tasks: taskInterface[];
  constructor(private router: Router) {
    this.taskService.setLocalStorage();
    this.tasks = this.taskService.getTasks();
    setback('/tasks')
  }
  clickBackPage(): void {
    handleBack(this.router);
  }

  addTask(){
    this.taskService.addTask(this.newTaskName(), this.newDescription())
    this.newTaskName.set('');
    this.newDescription.set('');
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

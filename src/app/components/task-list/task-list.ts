import {Component, inject, signal} from '@angular/core';
import { FormsModule} from '@angular/forms';
import {Task, taskInterface} from '../../services/task';
import {Router} from '@angular/router';
import {handleBack, setback} from '../../utils/backPage';
import {TabTask} from '../tab-task/tab-task';


@Component({
  selector: 'app-task-list',
  imports: [FormsModule, TabTask],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  public title = 'Task List';
  protected newTaskName = signal('');
  protected newDescription = signal('');
  protected taskService: Task = inject(Task);
  protected tasks = signal<taskInterface[]>([]);
  protected filtredTasks = signal<taskInterface[]>([]);
  protected searchTerm = signal('');
  constructor(private router: Router) {
    this.taskService.setLocalStorage();
    this.tasks.set(this.taskService.getTasks());
    setback('/tasks')
    this.filtredTasks.set(this.tasks());
  }

  addTask(){
    this.taskService.addTask(this.newTaskName(), this.newDescription())
    this.newTaskName.set('');
    this.newDescription.set('');
    this.tasks.set(this.taskService.getTasks());
    this.filtredTasks.set(this.tasks().filter(task =>
      task.name.toLowerCase().includes(this.searchTerm().toLowerCase()) ||
      task.description.toLowerCase().includes(this.searchTerm().toLowerCase())
    ));
  }

  activeSearch(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchTerm.set(target.value);
    this.filtredTasks.set(this.tasks().filter(task =>
      task.name.toLowerCase().includes(this.searchTerm().toLowerCase()) ||
      task.description.toLowerCase().includes(this.searchTerm().toLowerCase())
    ));
  }
}

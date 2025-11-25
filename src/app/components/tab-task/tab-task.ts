import {Component, input} from '@angular/core';
import {taskInterface} from '../../services/task';
import {Router} from '@angular/router';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-tab-task',
  imports: [DatePipe],
  templateUrl: './tab-task.html',
  styleUrl: './tab-task.css',
})
export class TabTask {
  public tasks = input<taskInterface[]>();
  constructor(private router: Router) {
  }
  openTask(id: number) {
    this.router.navigate(['/tasks', id]);
  }
}

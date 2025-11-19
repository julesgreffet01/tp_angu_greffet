import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {taskInterface} from '../task';
import {Task} from '../task';

@Component({
  selector: 'app-task-detail',
  imports: [],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
})
export class TaskDetail {
  protected task: taskInterface;
  protected taskService: Task = inject(Task);
  constructor(private route: ActivatedRoute)
  {
    let index: number = Number(this.route.snapshot.paramMap.get('index'));
    this.task = this.taskService.getTasks()[index];
  }
}

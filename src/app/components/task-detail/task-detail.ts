import {Component, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import type {taskInterface} from '../../services/task';
import {Task} from '../../services/task';
import {handleBack, setback} from '../../utils/backPage';

@Component({
  selector: 'app-task-detail',
  imports: [],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
})
export class TaskDetail {
  protected task: taskInterface;
  protected taskService: Task = inject(Task);
  constructor(private route: ActivatedRoute, private router: Router)
  {
    let index: number = Number(this.route.snapshot.paramMap.get('index'));
    this.task = this.taskService.getTasks()[index];
    setback('/tasks/' + index);
  }
  clickBackPage(): void {
    handleBack(this.router);
  }
}

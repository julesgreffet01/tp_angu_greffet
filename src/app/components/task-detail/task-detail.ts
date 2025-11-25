import {Component, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import type {taskInterface} from '../../services/task';
import {Task} from '../../services/task';
import {setback} from '../../utils/backPage';

@Component({
  selector: 'app-task-detail',
  imports: [],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
})
export class TaskDetail {
  protected title: string;
  protected task: taskInterface;
  protected taskService: Task = inject(Task);
  protected index: number;
  constructor(private route: ActivatedRoute, private router: Router)
  {
    let index: number = Number(this.route.snapshot.paramMap.get('index'));
    this.index = index;
    this.task = this.taskService.getTasks()[index];
    setback('/tasks/' + index);
    this.title = 'Task Detail - ' + this.task.name;
  }

  delTask() {
    this.taskService.delTask(this.index);
    this.router.navigate(['/tasks']);
    setback('/tasks/');
    setback('/tasks/');
  }

  changeState() {
    this.taskService.changeState(this.index);
    this.task.isFinished = !this.task.isFinished;
  }
}

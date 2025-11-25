import {Component} from '@angular/core';
import {setback} from '../../utils/backPage';
import {Task, type taskInterface} from '../../services/task';
import {TabTask} from '../tab-task/tab-task';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
  imports: [
    TabTask
  ]
})
export class Home {
  public title = 'Home page';
  protected recentTask: taskInterface[] = []


  constructor(private taskService: Task) {
    this.recentTask = this.taskService.getTasks().filter((task: taskInterface) => {
      return new Date(task.createdAt) > new Date(Date.now() - 2 * 60 * 60 * 1000);
    });
    setback('/')
  }

}

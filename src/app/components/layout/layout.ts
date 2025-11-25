import {Component, output, signal} from '@angular/core';
import {Router, RouterLink, RouterOutlet} from '@angular/router';
import {handleBack} from '../../utils/backPage';

@Component({
  selector: 'app-layout',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  pageTitle = signal('Task Manager');
  routes = [
    {
      name: 'Home',
      path: '/',
    },
    {
      name: 'Tasks',
      path: '/tasks',
    },
  ]

  constructor(private router: Router) {

  }

  onActivate(componentRef: any) {
    if (componentRef.title) {
      this.pageTitle.set(componentRef.title);
    }
  }

  clickBackPage(): void {
    handleBack(this.router);
  }
}

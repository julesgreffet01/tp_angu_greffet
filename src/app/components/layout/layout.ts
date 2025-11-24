import {Component, output, signal} from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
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
}

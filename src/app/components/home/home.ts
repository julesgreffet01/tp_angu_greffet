import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {handleBack, setback} from '../../utils/backPage';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  title = 'Home Page';

  constructor(private router: Router) {
    setback('/')
  }

  clickBackPage(): void {
    handleBack(this.router);
  }

}

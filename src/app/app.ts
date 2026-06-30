import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StopWatch } from "./stop-watch/stop-watch";
import { Quiz } from './quiz/quiz';

@Component({
  selector: 'app-root',
  imports: [ Quiz], //StopWatch
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular-mini-projects');
}

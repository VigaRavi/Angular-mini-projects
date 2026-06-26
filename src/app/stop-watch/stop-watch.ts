import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-stop-watch',
  imports: [],
  templateUrl: './stop-watch.html',
  styleUrls: ['./stop-watch.css'],
})
export class StopWatch {
time=signal(0);

interval :any;

Start(){
  this.interval = setInterval(() => {
this.time.update((value) => value + 1);

},1000);


}

Stop(){
  clearInterval(this.interval);   
}


Reset(){
  this.time.set(0);
  clearInterval(this.interval);}

}

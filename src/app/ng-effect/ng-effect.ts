import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-ng-effect',
  imports: [],
  templateUrl: './ng-effect.html',
  styleUrl: './ng-effect.css',
})
export class NgEffect {

  speed = signal(0);
  color = "black";

  fruit = signal('apple');


  constructor() {

    effect(() => {
      console.log("speed: ", this.speed());

      if (this.speed() > 0 && this.speed() < 80) {
        this.color = "green";
      }
      if (this.speed() >= 80 && this.speed() <= 120) {
        this.color = "yellow";
      }
      if (this.speed() > 120) {
        this.color = "red";
      }
    });

    effect(() => {
      console.log("fruit: ", this.fruit());
    });
  }

  increment() {
    this.speed.set(this.speed() + 10);
  }

  changeFruit() {
    this.fruit.set('banana');
  }
}

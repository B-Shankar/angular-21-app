import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-ng-signals',
  imports: [],
  templateUrl: './ng-signals.html',
  styleUrl: './ng-signals.css',
})
export class NgSignals {

  data = 10;
  newData = signal(0);

  constructor() {
    effect(() => {
      // console.log("data: " + this.data);
      console.log("newData: " + this.newData());

      if (this.newData() == 10) {
        this.newData.set(0);
      }
    })
  }

  updateData() {
    this.data++;
  }

  updateNewData() {
    this.newData.set(this.newData() + 1);
  }
}

import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Profile } from './profile/profile';
import { Login } from "./login/login";
import { Datatype } from './datatype/datatype';
import { SignUp } from './sign-up/sign-up';
import { NgSignals } from './ng-signals/ng-signals';
import { ComputedSignals } from './computed-signals/computed-signals';
import { NgEffect } from './ng-effect/ng-effect';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Profile, Login, Datatype, SignUp, NgSignals, ComputedSignals, NgEffect],
  templateUrl: './app.html',
  // template: `<h1>This Is My Angular App 21</h1>`,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-21-app');
  name = "Angular App"
  date = new Date();
  count = 0

  getName() {
    return this.name
  }

  getFavNum(a: number, b: number) {
    return a + b + 1;
  }

  callMe() {
    console.log("Angular 21");
    alert("hello, Angular 21!");
  }

  counter(action: string = 'plus') {
    if (action == 'minus') {
      this.count > 0 && this.count--;
    } else {
      this.count++;
    }
    console.log(this.count);
  }
}

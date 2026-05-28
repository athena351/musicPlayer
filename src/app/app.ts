import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Player } from "./player/player";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Player],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('musicPlayer');
}

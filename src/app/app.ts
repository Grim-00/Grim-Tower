import { Component, signal } from '@angular/core';
import { BattleScreen } from './game/components/battle-screen/battle-screen';
import { GamePage } from './game/components/game-page/game-page';

@Component({
  selector: 'app-root',
  imports: [GamePage],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('grim-tower');
}
import { DecimalPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { UpgradePanelComponent } from '../upgrade-panel-component/upgrade-panel-component';
import { BattleScreen } from '../battle-screen/battle-screen';
import { GameFacade } from '../../services/game-facade';

type GameTab =
  | 'upgrades'
  | 'factory'
  | 'alchemy'
  | 'research'

@Component({
  imports: [BattleScreen, UpgradePanelComponent, DecimalPipe],
  selector: 'app-game-page',
  styleUrl: './game-page.scss',
  templateUrl: './game-page.html',
})
export class GamePage {
  public readonly game = inject(GameFacade)

  public readonly activeTab =
    signal<GameTab>('upgrades')

  public readonly tabs: {
    id: GameTab
    name: string
  }[] = [
      { id: 'upgrades', name: 'Upgrades' },
      { id: 'factory', name: 'Factory' },
      { id: 'alchemy', name: 'Alchemy' },
      { id: 'research', name: 'Research' }
    ]
}

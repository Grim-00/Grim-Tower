import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { GameFacade } from '../../services/game-facade';
import { UpgradeAmount } from '../../models/upgrade-definition';

@Component({
  imports: [DecimalPipe],
  selector: 'app-upgrade-panel',
  styleUrl: './upgrade-panel-component.scss',
  templateUrl: './upgrade-panel-component.html',
})
export class UpgradePanelComponent {
  public readonly game = inject(GameFacade)

  public readonly buyOptions: {
    label: string
    value: UpgradeAmount
  }[] = [
    { label: 'x1', value: 1 },
    { label: 'x10', value: 10 },
    { label: 'x100', value: 100 },
    { label: 'MAX', value: 'max' }
  ]
}

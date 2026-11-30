import { afterNextRender, Component, ElementRef, inject, OnDestroy, viewChild } from '@angular/core';
import { GameFacade } from '../../services/game-facade';
import { DecimalPipe } from '@angular/common';

@Component({
  imports: [DecimalPipe],
  selector: 'app-battle-screen',
  styleUrl: './battle-screen.scss',
  templateUrl: './battle-screen.html',
})
export class BattleScreen implements OnDestroy {

  private readonly game = inject(GameFacade)

  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('battleCanvas')
  private canvas: HTMLCanvasElement | null = null

  constructor() {
    afterNextRender(() => {
      this.canvas = this.canvasRef().nativeElement
      this.game.attachCanvas(this.canvas)
    })
  }

  ngOnDestroy(): void {
    if (this.canvas) {
      this.game.detatchCanvas(this.canvas)
    }
  }
}

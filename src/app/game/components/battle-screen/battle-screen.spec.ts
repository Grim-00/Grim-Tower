import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BattleScreen } from './battle-screen';

describe('BattleScreen', () => {
  let component: BattleScreen;
  let fixture: ComponentFixture<BattleScreen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BattleScreen],
    }).compileComponents();

    fixture = TestBed.createComponent(BattleScreen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

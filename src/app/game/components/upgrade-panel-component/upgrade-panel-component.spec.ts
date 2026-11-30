import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UpgradePanelComponent } from './upgrade-panel-component';

describe('UpgradePanelComponent', () => {
  let component: UpgradePanelComponent;
  let fixture: ComponentFixture<UpgradePanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpgradePanelComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UpgradePanelComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

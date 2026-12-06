import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgeValidation } from './age-validation';

describe('AgeValidation', () => {
  let component: AgeValidation;
  let fixture: ComponentFixture<AgeValidation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgeValidation],
    }).compileComponents();

    fixture = TestBed.createComponent(AgeValidation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

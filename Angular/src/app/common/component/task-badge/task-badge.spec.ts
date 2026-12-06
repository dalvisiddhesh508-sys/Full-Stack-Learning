import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskBadge } from './task-badge';

describe('TaskBadge', () => {
  let component: TaskBadge;
  let fixture: ComponentFixture<TaskBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskBadge],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskBadge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

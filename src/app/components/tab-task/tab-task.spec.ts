import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabTask } from './tab-task';

describe('TabTask', () => {
  let component: TabTask;
  let fixture: ComponentFixture<TabTask>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabTask]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TabTask);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

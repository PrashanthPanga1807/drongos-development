import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Layout13reactiveformComponent } from './layout13reactiveform.component';

describe('Layout13reactiveformComponent', () => {
  let component: Layout13reactiveformComponent;
  let fixture: ComponentFixture<Layout13reactiveformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Layout13reactiveformComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Layout13reactiveformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

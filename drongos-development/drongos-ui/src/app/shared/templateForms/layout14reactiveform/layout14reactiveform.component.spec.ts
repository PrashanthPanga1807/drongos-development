import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Layout14reactiveformComponent } from './layout14reactiveform.component';

describe('Layout14reactiveformComponent', () => {
  let component: Layout14reactiveformComponent;
  let fixture: ComponentFixture<Layout14reactiveformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Layout14reactiveformComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Layout14reactiveformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

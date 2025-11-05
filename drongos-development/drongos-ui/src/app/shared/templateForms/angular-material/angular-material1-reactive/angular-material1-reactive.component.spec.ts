import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AngularMaterial1ReactiveComponent } from './angular-material1-reactive.component';

describe('AngularMaterial1ReactiveComponent', () => {
  let component: AngularMaterial1ReactiveComponent;
  let fixture: ComponentFixture<AngularMaterial1ReactiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AngularMaterial1ReactiveComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AngularMaterial1ReactiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

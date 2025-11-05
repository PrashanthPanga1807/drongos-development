import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AngularMaterial1TdfComponent } from './angular-material1-tdf.component';

describe('AngularMaterial1TdfComponent', () => {
  let component: AngularMaterial1TdfComponent;
  let fixture: ComponentFixture<AngularMaterial1TdfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AngularMaterial1TdfComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AngularMaterial1TdfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

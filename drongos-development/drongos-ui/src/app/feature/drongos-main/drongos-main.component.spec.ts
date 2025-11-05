import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrongosMainComponent } from './drongos-main.component';

describe('DrongosMainComponent', () => {
  let component: DrongosMainComponent;
  let fixture: ComponentFixture<DrongosMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DrongosMainComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DrongosMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

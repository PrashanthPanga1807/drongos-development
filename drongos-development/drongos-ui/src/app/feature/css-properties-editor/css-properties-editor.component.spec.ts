import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CssPropertiesEditorComponent } from './css-properties-editor.component';

describe('CssPropertiesEditorComponent', () => {
  let component: CssPropertiesEditorComponent;
  let fixture: ComponentFixture<CssPropertiesEditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CssPropertiesEditorComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CssPropertiesEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CodeGeneratorOutputComponent } from './code-generator-output.component';

describe('CodeGeneratorOutputComponent', () => {
  let component: CodeGeneratorOutputComponent;
  let fixture: ComponentFixture<CodeGeneratorOutputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CodeGeneratorOutputComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CodeGeneratorOutputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

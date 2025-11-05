import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-css-properties-editor',
  templateUrl: './css-properties-editor.component.html',
  styleUrl: './css-properties-editor.component.scss'
})
export class CssPropertiesEditorComponent {

  @Input() cssProperties: { [key: string]: string } = {};
  @Output() cssPropertiesChange = new EventEmitter<any>();

  constructor(private cdr: ChangeDetectorRef) {}

  getCssProperty(key: string): string {
    return this.cssProperties[key] || '';
  }
  
updateProperty(property: string, value: string) {
  console.log(`Updating ${property} to ${value}`);
  this.cssProperties[property] = value;
  this.cdr.detectChanges(); 
}

trackByKey(index: number, item: { key: string }) {
  return item.key; 
}
 
 onCssPropertyChange(property: string, value: any) {
    const updatedProperties = { ...this.cssProperties, [property]: value };
    this.cssPropertiesChange.emit(updatedProperties);
  }

  updateColorProperty(property: string, value: string) {
    console.log(`Updating ${property} to ${value}`);
    this.cssProperties[property] = value;
    this.cssPropertiesChange.emit(this.cssProperties);
    this.cdr.detectChanges();
  }
 
  isColorProperty(key: string): boolean {
    return key.toLowerCase().includes('color');
  }
}

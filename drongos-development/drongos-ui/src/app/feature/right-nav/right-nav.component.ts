import { Component, Output, EventEmitter, TemplateRef } from '@angular/core';
import { BasicProperty, LabelElement } from '../model/element-data'; // Adjust the import based on actual usage
import { DrongosDataStructure, RadioOption } from '../drongos-main/model/drongos-data';

@Component({
  selector: 'right-nav',
  templateUrl: './right-nav.component.html',
  styleUrls: ['./right-nav.component.scss']
})
export class RightNavComponent {
  @Output() addRow = new EventEmitter<void>();
  @Output() removeRow = new EventEmitter<void>();
  @Output() addColumn = new EventEmitter<void>();
  @Output() removeColumn = new EventEmitter<void>();
  @Output() mergeColumns = new EventEmitter<void>();
  @Output() instanceChange = new EventEmitter<LabelElement>();
  @Output() frameworkChange = new EventEmitter<DrongosDataStructure>();
  @Output() alignmentChanged: EventEmitter<string> = new EventEmitter<string>();
  

  navProperties!: Array<any>;
  drongosData!:DrongosDataStructure;

  fontStyleTemplate!: TemplateRef<any>;
  showPassword = false;

  fontWeights: string[] = [
    'bold', 'normal'];

  fontStyles: string[] = [
    'normal',
    'italic',
    'oblique'
  ];

  fontFamilies: string[] = [
    'Arial',
    'Courier New',
    'Georgia',
    'Times New Roman',
    'Verdana',
    'Tahoma',
    'Trebuchet MS',
    'Comic Sans MS'
  ];

  inputTypes: Array<string> = ['text', 'number', 'password'];

  onValueChange(data: LabelElement) {
    this.instanceChange.emit(data);
  }
  onFrameworkChange(data:DrongosDataStructure){
    this.frameworkChange.emit(data);
  }

  emitAlignment(alignment: string) {
    this.alignmentChanged.emit(alignment);
  }
  
  
  getIconHTML(iconClass: string): string {
    if (!iconClass) return '';
    return `<i class="${iconClass}"></i>`;
  }

  addDropdownOption(element: any, newOption: string): void {
    if (newOption && !element.opts.includes(newOption)) {
      element.opts.push(newOption);
    }
  }


  getButtonClasses(buttonType: string): string {
    switch (buttonType) {
      case 'primary':
        return 'btn btn-primary';
      case 'secondary':
        return 'btn btn-secondary';
      case 'success':
        return 'btn btn-success';
      case 'danger':
        return 'btn btn-danger';
      case 'warning':
        return 'btn btn-warning';
      case 'info':
        return 'btn btn-info';
      case 'light':
        return 'btn btn-light';
      case 'dark':
        return 'btn btn-dark';
      case 'link':
        return 'btn btn-link';
      case 'outline-primary':
        return 'btn btn-outline-primary';
      default:
        return 'btn btn-primary';
    }
  }


  deleteDropdownOption(element: any, optionToDelete: string) {
    const index = element.opts.indexOf(optionToDelete);
    if (index !== -1) {
      element.opts.splice(index, 1);
    }
  }

  renderProperties(viewportData: Array<any>): void {
    this.navProperties = viewportData;
    console.log(this.navProperties,"==============================ABCD")
  }

  renderDrongosProperties(drongosData: DrongosDataStructure): void {
    this.drongosData = { ...drongosData };
    console.log(this.drongosData);
  }

  dispatchAction(action: string) {
    switch (action) {
      case 'ADD_ROW':
        this.addRow.emit();
        break;
      case 'REMOVE_ROW':
        this.removeRow.emit();
        break;
      case 'ADD_COL':
        this.addColumn.emit();
        break;
      case 'REMOVE_COL':
        this.removeColumn.emit();
        break;
      case 'MERGE_COL':
        this.mergeColumns.emit();
        break;
      case 'SIZE':
        console.log("Size");
        break;

      case 'EMAIL_ENTERED':
        console.log("Email action triggered");
        break;

      case 'DATE_CLICKED':
        console.log("Date picker action triggered");
        break;

      case 'Label_change':
        console.log("Label");
        break;

      default:
        break;
    }
  }
}

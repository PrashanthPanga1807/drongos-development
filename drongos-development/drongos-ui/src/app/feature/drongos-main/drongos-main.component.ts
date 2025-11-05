import { CdkDragDrop, transferArrayItem } from '@angular/cdk/drag-drop';
import {
  AfterContentInit,
  AfterViewInit,
  ApplicationRef,
  ChangeDetectorRef,
  Component,
  ComponentFactory,
  ComponentFactoryResolver,
  ComponentRef,
  ElementRef,
  HostListener,
  Injector,
  OnChanges,
  SimpleChanges,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { ViewPortComponent } from '../view-port/view-port.component';
import { RightNavComponent } from '../right-nav/right-nav.component';
import { ViewPort } from './model/viewport';
import { InputText } from './model/input-text';
import { EmailInput } from './model/email';
import { DatePickerInput } from './model/date-picker';
import { LabelInput } from './model/label';
import { RadioButtonInput } from './model/radio-input';
import { NumberInput } from './model/number-input';
import { PasswordInput } from './model/password';
import { TextArea } from './model/textarea';
import { Dropdown } from './model/dropdown';
import { ButtonInput } from './model/button';
import { RangeSliderInput } from './model/range-slider';
import { CheckBoxInput } from './model/check-box';
import { DrongosData, DrongosDataStructure } from './model/drongos-data';
import { CodeTransferService } from '../../shared/CodeGenerator/services/code-transfer.service';
import { cellDetails } from './model/cell';
import { JsonTransferSerice } from '../../shared/CodeGenerator/services/json-transfer.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-drongos-main',
  templateUrl: './drongos-main.component.html',
  styleUrl: './drongos-main.component.scss',
  providers: [LabelInput,InputText,EmailInput,TextArea,Dropdown,RadioButtonInput,CheckBoxInput,ButtonInput,DatePickerInput,RangeSliderInput] 
})
export class DrongosMainComponent implements OnChanges {
  @ViewChild(ViewPortComponent)
  viewportComponent!: ViewPortComponent;

  @ViewChild('viewport', { read: ViewContainerRef })
  viewportRef!: ViewContainerRef;

  @ViewChild(RightNavComponent) rightNav!: RightNavComponent;

  showPreview: boolean = false;
  iconData: any;

  position = { x: 0, y: 0 };

  draggedComponentRef: ComponentRef<any> | null = null;

  instance: any;
  cssData: any;
  type: any;
  frameworkData!: DrongosDataStructure;
  cellData!: any;

  grid: any;

  currentAlignment: string = 'center';
  componentRefs: any[][] = [];
  private subscription!: Subscription;

  //  { icon: 'fas fa-lock', iconLabel: 'Password Input', label: 'password', type: 'password' },
  // { icon: 'fas fa-sort-numeric-up-alt', iconLabel: 'Number Input', label: 'Number', type: 'number' },
  formElements = [
   // { icon: 'fas fa-heading', iconLabel: 'Heading', label: 'Title', type: 'title' },
    { icon: 'fa-solid fa-closed-captioning', iconLabel: 'Label', label: 'Label', type: 'label' },
    { icon: 'fa-solid fa-i-cursor', iconLabel: 'Input', label: 'Input', type: 'text' },
    { icon: 'fas fa-envelope', iconLabel: 'Email Input', label: 'email', type: 'email' },
    { icon: 'fa-solid fa-text-width', iconLabel: 'Text area', label: 'Textarea', type: 'textarea' },
    { icon: 'fa-regular fa-square-caret-down', iconLabel: 'Select', label: 'Select', type: 'select' },
    { icon: 'fas fa-dot-circle', iconLabel: 'Radio', label: 'Radio', type: 'radio' },
    { icon: 'fas fa-check-square', iconLabel: 'Check boxes', label: 'Checkbox', type: 'checkbox' },
    { icon: 'fa-solid fa-hand-pointer', iconLabel: 'Button', label: 'Button', type: 'button' },
    { icon: 'fas fa-calendar', iconLabel: 'Date picker', label: 'Date', type: 'date' },
    { icon: 'fas fa-sliders-h', iconLabel: 'Range Slider', label: 'Range', type: 'range' },
  ];

  buttonTypes = [
    { label: 'Primary', class: 'btn btn-primary', type: 'button' },
    { label: 'Secondary', class: 'btn btn-secondary', type: 'button' },
    { label: 'Success', class: 'btn btn-success', type: 'button' },
    { label: 'Danger', class: 'btn btn-danger', type: 'button' },
    { label: 'Warning', class: 'btn btn-warning', type: 'button' },
    { label: 'Info', class: 'btn btn-info', type: 'button' },
    { label: 'Light', class: 'btn btn-light', type: 'button' },
    { label: 'Dark', class: 'btn btn-dark', type: 'button' },
    { label: 'Link', class: 'btn btn-link', type: 'button' },

    { label: 'Primary', class: 'btn btn-outline-primary', type: 'button' },
    { label: 'Secondary', class: 'btn btn-outline-secondary', type: 'button' },
    { label: 'Success', class: 'btn btn-outline-success', type: 'button' },
    { label: 'Danger', class: 'btn btn-outline-danger', type: 'button' },
    { label: 'Warning', class: 'btn btn-outline-warning', type: 'button' },
    { label: 'Info', class: 'btn btn-outline-info', type: 'button' },
    { label: 'Light', class: 'btn btn-outline-light', type: 'button' },
    { label: 'Dark', class: 'btn btn-outline-dark', type: 'button' },
  ];

  handleAlignmentChange(alignment: string) {
    this.currentAlignment = alignment;
    console.log('Content alignment changed to:', this.currentAlignment);
    if (this.viewportComponent) {
      this.viewportComponent.applyAlignment(this.currentAlignment);
    }
  }

  constructor(
    private componentFactoryResolver: ComponentFactoryResolver,
    private cdr: ChangeDetectorRef,
    private codeTransferService: CodeTransferService,
    private jsontranferservice: JsonTransferSerice,
    public labelInput: LabelInput,
    public textInput: InputText,
    public emailInput: EmailInput,
    public textareaInput: TextArea,
    public dropdownInput: Dropdown,
    public radioInput: RadioButtonInput,
    public checkboxInput: CheckBoxInput,
    public buttonInput: ButtonInput,
    public dateInput: DatePickerInput,
    public rangeInput: RangeSliderInput,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    console.log(this.rightNav, 'right nav', changes);
  }
  ngOnInit() {
     this.subscription = this.jsontranferservice.component2Notifier$.subscribe(
      () => {
        this.generateJSON();
        //this.gene
      }
    );
  }
  showRightNav: boolean = false;

  handleEmptySpaceClick(): void {
    this.showRightNav = true;
  }

  mouseMoved(event: MouseEvent): void {
    this.position.x = event.clientX + 1;
    this.position.y = event.clientY + 1;
  }

  mouseUp() {
    this.showPreview = false;
  }

  onIconSelected(event: any): void {
    this.showPreview = true;
    this.iconData = event;
    this.position.x = event.event.clientX;
    this.position.y = event.event.clientY;
  }

  onButtonSelected(event: any): void {
    this.showPreview = true;
    this.iconData = event;
    console.log('this.icon in button', this.iconData);
    this.viewportComponent.buttonClass = this.iconData.element.class;
    this.position.x = event.event.clientX;
    this.position.y = event.event.clientY;
  }

  onDrop(event: any): void {
    if (this.iconData?.element) {
      this.createDynamicComponent(this.iconData?.element, event);
    }
    this.clearDragData();
  }

  clearDragData(): void {
    this.iconData = null;
    this.draggedComponentRef = null;
    this.showPreview = false;
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Delete' && this.viewportComponent?.gridSelectedCell) {
      const rowIndex = this.viewportComponent.gridSelectedCell.row;
      const colIndex = this.viewportComponent.gridSelectedCell.col;
      const cell = this.componentRefs[rowIndex][colIndex];

      if (cell?.instance) {
        this.componentRefs[rowIndex][colIndex] = [];
        this.viewportComponent.deleteSelectedInstance();
        console.log('Component destroyed:', cell.componentRef);
      } else {
        console.warn('No component reference found to destroy.');
      }
    }
  }

  onComponentSelected(data: any) {
    this.type = data.type;
    const formElementsData =data.formElementData?[data.formElementData]:null;
    switch (this.type) {
      case 'text':
        this.rightNav.renderProperties(formElementsData? formElementsData: this.textInput.data);
        break;
      case 'email':
        this.rightNav.renderProperties(formElementsData? formElementsData: this.emailInput.data);
        break;
      case 'date':
        this.rightNav.renderProperties(formElementsData? formElementsData: this.dateInput.data);
        break;
      case 'label':
        this.rightNav.renderProperties(formElementsData? formElementsData: this.labelInput.data);
        break
      case 'radio':
        this.rightNav.renderProperties(formElementsData? formElementsData: this.radioInput.data);
        break;
      case 'textarea':
        this.rightNav.renderProperties(formElementsData? formElementsData: this.textareaInput.data);
        break;
      case 'select':
        this.rightNav.renderProperties(formElementsData? formElementsData: this.dropdownInput.data);
        break;
      case 'button':
        this.rightNav.renderProperties(formElementsData? formElementsData: this.buttonInput.data);
        break;
      case 'range':
        this.rightNav.renderProperties(formElementsData? formElementsData: this.rangeInput.data);
        break;
      case 'checkbox':
        this.rightNav.renderProperties(formElementsData? formElementsData: this.checkboxInput.data);
        break;
      case 'empty':
        this.rightNav.renderProperties(cellDetails.data);
        break;
      case 'merged':
        this.rightNav.renderProperties(cellDetails.data);
        break;
      default:
        break;
    }
  }

  createDynamicComponent(element: any, event: any) {
    const type = element.type;
    let data!: any;
    switch (type) {
      case 'label':
        data =this.labelInput.data;
        break;
      case 'text':
        data = this.textInput.data;
        break;
      case 'email':
        data = this.emailInput.data;
        break;
      case 'textarea':
        data =  this.textareaInput.data;
        break;
      case 'select':
        data =  this.dropdownInput.data;
        break;
      case 'radio':
        data = this.radioInput.data;
        break;
      case 'checkbox':
        data =  this.checkboxInput.data;
        break;
      case 'button':
        data = this.buttonInput.data;
        break;
      case 'date':
        data =  this.dateInput.data;
        break;
      case 'range':
        data =  this.rangeInput.data;
        break;
      default:
        console.error('Unknown component type');
        break;
    }

    if (data) {
      this.viewportComponent.addComponentInstance(data, type);
      this.showPreview = false;
    } else {
      console.log('data undefined');
    }
  }
  getRandomColor(): string {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  generateJSON(): void {
    if (!this.grid || !Array.isArray(this.grid) || this.grid.length === 0) {
     // alert('Layout not created');
      console.error('Invalid grid structure');
      return;
    }

    const calculateColMd = (cellWidth: number, totalWidth: number): number => {
      const colMd = Math.round((cellWidth / totalWidth) * 12);
      return Math.max(1, Math.min(12, colMd));
    };

    const simplifyProperties = (properties: any): any => {
      if (!properties || typeof properties !== 'object') {
        return properties;
      }
      const result: any = {};
      if (Array.isArray(properties.data)) {
        result.data = properties.data;
      }
      if (properties.buttonClass) {
        result.buttonClass = properties.buttonClass;
      }
      return result;
    };

    const row: any[] = [];
    this.grid.forEach((gridRow: any[], rowIndex: number) => {
      if (!Array.isArray(gridRow)) {
        console.error(`Invalid row at index ${rowIndex}`);
        return;
      }

      const columns: any[] = [];
      const totalWidth = gridRow.reduce(
        (sum: number, cell: any) => sum + (cell?.width || 0),
        0
      );

      gridRow.forEach((cell: any, colIndex: number) => {
        if (!cell) {
          console.error(`Invalid cell at row ${rowIndex}, column ${colIndex}`);
          return;
        }

        const colMd = cell.width ? calculateColMd(cell.width, totalWidth) : 12;
        let type = 'empty';
        let justifyColumnContent = cell.alignment
        let properties = {};
        let width = cell.width ? cell.width : '';

        if (
          this.componentRefs &&
          this.componentRefs[rowIndex] &&
          this.componentRefs[rowIndex][colIndex]
        ) {
          const componentRef = this.componentRefs[rowIndex][colIndex];
          console.log(componentRef, 'in json');
          type = cell.type || 'empty';
          properties = simplifyProperties(componentRef.instance);
        }

        columns.push({
          colMd: colMd,
          type,
          justifyColumnContent,
          properties,
          width,
        });
      });

      row.push({
        columns,
      });
    });

    const jsonData = {
      container: true,
      javaScriptFramework: this.frameworkData?.selectedFramework || 'Angular',
      cssFramework: this.frameworkData?.selectedCssFramework || 'Bootstrap',
      formType: this.frameworkData?.selectedFormType || 'Template-Driven',
      backEndIntegration: false,
      unitTest: false,
      row,
    };

    console.log('Generated JSON:', JSON.stringify(jsonData));
    if (
      this.codeTransferService &&
      typeof this.codeTransferService.updateJsonData === 'function'
    ) {
      this.codeTransferService.updateJsonData(JSON.stringify(jsonData));
    } else {
      console.error(
        'codeTransferService or updateJsonData method is not available'
      );
    }
  }

  trimJsonValues(obj: any): any {
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        if (typeof obj[key] === 'string') {
          obj[key] = obj[key].trim();
        } else if (typeof obj[key] === 'object' && obj[key] !== null) {
          this.trimJsonValues(obj[key]);
        }
      }
    }
    return obj;
  }

  updateInstanceProperties(data: any) {
    console.log('in main', data);
    this.cssData = data;
    if (data.type === 'empty') {
      this.cellData = data;
      this.viewportComponent.applyRowStyle(data);
    } else
      this.viewportComponent.updateComponentProperties(this.type, this.cssData);
    // this.updateComponentProperties(this.instance, this.type, this.cssData);
  }

  updateJsonFramework(data: DrongosDataStructure) {
    console.log('update json framework----------------->', data);
    this.frameworkData = data;
  }

  onViewportClick(data: any): void {
    data.event.stopPropagation();
    this.grid = data.grid;
    this.componentRefs = data.componentRefs;
    console.log('Viewport clicked!');
    this.rightNav.renderProperties(ViewPort.value);
  }
  onOutsideViewport(event: MouseEvent) {
    console.log('on Outside viewport click');
    this.rightNav.renderDrongosProperties(DrongosData.value);
  }

  stopPropagation(event: MouseEvent): void {
    event.stopPropagation();
  }
  callModifyGrid(action: 'add' | 'remove', type: 'row' | 'col') {
    this.viewportComponent.modifyGrid(action, type);
  }

  callMergeFields(type: 'row' | 'col') {
    this.viewportComponent.mergeFields(type);
  }
}

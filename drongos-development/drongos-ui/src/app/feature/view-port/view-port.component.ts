import {
  ChangeDetectorRef,
  Component,
  ComponentFactory,
  ComponentFactoryResolver,
  ComponentRef,
  ElementRef,
  EventEmitter,
  Injector,
  Output,
  QueryList,
  ViewChildren,
  ViewContainerRef,
} from '@angular/core';
import { ButtonComponent } from '../../shared/forms/FormElements/button/button.component';
import { CheckboxComponent } from '../../shared/forms/FormElements/checkbox/checkbox.component';
import { DateComponent } from '../../shared/forms/FormElements/date/date.component';
import { DropdownComponent } from '../../shared/forms/FormElements/dropdown/dropdown.component';
import { EmailComponent } from '../../shared/forms/FormElements/email/email.component';
import { InputComponent } from '../../shared/forms/FormElements/input/input.component';
import { LabelsComponent } from '../../shared/forms/FormElements/labels/labels.component';
import { NumberInputComponent } from '../../shared/forms/FormElements/number-input/number-input.component';
import { PasswordComponent } from '../../shared/forms/FormElements/password/password.component';
import { RadiobuttonComponent } from '../../shared/forms/FormElements/radiobutton/radiobutton.component';
import { RangeComponent } from '../../shared/forms/FormElements/range/range.component';
import { TextareaComponent } from '../../shared/forms/FormElements/textarea/textarea.component';
import { HttpClient } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { DraftService } from '../../shared/CodeGenerator/services/draft.service';

interface Field {
  type: any;
  componentRef?: ComponentRef<any>;
  formElementData?: any;
  mergedComponents?: ComponentRef<any>[];
  label: string;
  editingLabel?: boolean;
  height: any;
  width?: any;
  bgClr?: string;
  borderClr?: string;
  alignment?: string;
}

@Component({
  selector: 'view-port',
  templateUrl: './view-port.component.html',
  styleUrls: ['./view-port.component.scss'],
})
export class ViewPortComponent {
  @ViewChildren('dynamicComponentContainer', { read: ViewContainerRef })
  dynamicComponentContainers!: QueryList<ViewContainerRef>;

  @Output() iconDropped: EventEmitter<any> = new EventEmitter<any>();
  @Output() componentSelected: EventEmitter<any> = new EventEmitter<any>();
  @Output() emptySpaceClicked = new EventEmitter<void>();
  @Output() viewportClicked = new EventEmitter<any>();

  grid: Field[][] = [];
  componentRefs: any[][] = [];
  buttonClass!: string;

  selectedRowIndexes: number[] = [];
  selectedColIndexes: number[] = [];
  defaultRowHeight = 50;
  defaultColWidth = 100;
  gridSelectedCell = { row: 0, col: 0, width: 0, height: 0, bgClr: '' };
  isCellSelected: boolean = false;
  alignment: string = '';
  instance: any;
  selectedInstancePosition!: { rowIndex: number; colIndex: number };
  layoutindex!: number;
  private subscription!: Subscription;

  constructor(
    public elementRef: ElementRef,
    private cdRef: ChangeDetectorRef,
    private componentFactoryResolver: ComponentFactoryResolver,
    private injector: Injector,
    private http: HttpClient,
    private draftService: DraftService
  ) {}

  AddBUtton() {
    this.modifyGrid('add', 'col');
  }

  ngOnInit() {
    this.subscription = this.draftService.saved_draft$.subscribe(async () => {
      const layout = this.addToDraft();
      if (layout) {
        await this.draftService.saveJsonAsFile(layout);
      }
    });

    this.draftService.loadLayout$.subscribe((layoutData: any) => {
      this.processLayoutData(layoutData);
    });
  }

  processLayoutData(layout: any) {
    if (layout) {
      const data = layout;
      this.grid = layout;
      for (let rindex = 0; rindex < data.length; rindex++) {
        const rowData = data[rindex];
        for (let cindex = 0; cindex < rowData.length; cindex++) {
          const columnData = rowData[cindex];
          this.gridSelectedCell = {
            row: rindex,
            col: cindex,
            width: columnData.width,
            height: columnData.height,
            bgClr: '',
          };
          if (columnData.formElementData) {
            this.loadComponentInstance(
              columnData.formElementData,
              columnData.type,
              columnData.alignment
            );
          }
        }
      }
    } else {
      console.error('Invalid index or no layout found.');
      this.grid = [];
    }
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  applyRowStyle(data: any) {
    const { row, col } = this.gridSelectedCell;

    if (this.grid[row] && this.grid[row][col]) {
      this.grid[row][col].bgClr = data.bgClr;
      this.grid[row][col].borderClr = data.borderClr;

      if (data.width) {
        this.grid[row][col].width = data.width;
      }

      if (data.height) {
        this.grid[row][col].height = data.height;
      }
    }
    console.log(this.grid, '*********************************');
  }

  onViewportClick(mouseEvent: MouseEvent) {
    this.viewportClicked.emit({
      event: mouseEvent,
      grid: this.grid,
      componentRefs: this.componentRefs,
    });
  }

  onEmptySpaceClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (target.classList.contains('viewport')) {
      this.emptySpaceClicked.emit();
    }
  }

  deleteSelectedInstance() {
    const { row, col } = this.gridSelectedCell;
    if (row !== -1 && col !== -1) {
      const selectedCell = this.grid[row][col];
      selectedCell.componentRef?.destroy();
      console.log(
        'delete selected type------------------------->',
        selectedCell.type
      );
      if (selectedCell.type !== 'component' && selectedCell.type !== 'empty') {
        this.grid[row][col] = {
          type: 'empty',
          label: 'Empty',
          height: selectedCell.height,
          width: selectedCell.width,
        };
      } else {
        alert('You have selected an empty cell or no cell is selected.');
        return;
      }

      //  this.gridSelectedCell = { row: -1, col: -1, width: 0, height: 0 };
      this.selectedRowIndexes = [];
      this.selectedColIndexes = [];

      console.log(`Deleted instance in cell at row ${row}, column ${col}`);
    } else {
      alert('You have selected an empty cell or no cell is selected.');
    }
  }

  applyAlignment(alignment: string): void {
    const { row, col } = this.gridSelectedCell;

    if (row !== -1 && col !== -1 && this.grid[row] && this.grid[row][col]) {
      this.grid[row][col].alignment = alignment;
      this.cdRef.detectChanges();
    } else {
      alert('Please select a valid cell before applying alignment.');
    }
  }

  renderDynamicComponents(formInstance: any, row: number, col: number) {
    const container = this.getContainerByPosition(row, col);
    if (container) {
      container.insert(formInstance.hostView);
    } else {
      console.warn(`No container found for position [${row}, ${col}]`);
    }
  }

  getContainerByPosition(
    rowIndex: number,
    colIndex: number
  ): ViewContainerRef | null {
    const containerIndex = this.calculateContainerIndex(rowIndex, colIndex);
    return this.dynamicComponentContainers.get(containerIndex) || null;
  }

  calculateContainerIndex(rowIndex: number, colIndex: number): number {
    let index = 0;
    for (let i = 0; i < rowIndex; i++) {
      index += this.grid[i].length;
    }
    return index + colIndex;
  }

  loadComponentInstance(formElementData: any[], type: string, alignment: any) {
    const { row, col, width, height } = this.gridSelectedCell;
    // if (this.isCellSelected) {
    this.grid[row][col] = {
      type: type,
      formElementData: formElementData,
      label: 'Component',
      height: height,
      width: width,
      alignment: alignment,
    };

    console.log(this.grid, 'gridddddddddddd');
    const formInstance = this.createInstance(formElementData, type);
    this.updateComponentProperties(type, formElementData);
    console.log(
      formInstance,
      'instance----------------------------------------------'
    );
    setTimeout(() => this.renderDynamicComponents(formInstance, row, col), 0);
    // }
  }

  addComponentInstance(formElementData: any, type: string) {
    const { row, col, width, height } = this.gridSelectedCell;
    if (this.isCellSelected) {
      this.grid[row][col] = {
        type: type,
        //  componentRef: componentRef,
        // formElementData: formElementData,
        label: 'Component',
        height: height,
        width: width,
        alignment: this.alignment,
      };

      console.log(this.grid, 'gridddddddddddd');
      const formInstance = this.createInstance(formElementData, type);
      console.log(
        formInstance,
        'instance----------------------------------------------'
      );
      setTimeout(() => this.renderDynamicComponents(formInstance, row, col), 0);
    } else {
      alert('Please select a valid cell before adding a component.');
    }
  }

  createInstance(formElementData: any, type: string): any {
    let componentFactory: ComponentFactory<any> | undefined;
    let componentRef;
    switch (type) {
      case 'label':
        componentFactory =
          this.componentFactoryResolver.resolveComponentFactory(
            LabelsComponent
          );
        break;
      case 'text':
        componentFactory =
          this.componentFactoryResolver.resolveComponentFactory(InputComponent);
        break;
      case 'email':
        componentFactory =
          this.componentFactoryResolver.resolveComponentFactory(EmailComponent);
        break;
      case 'password':
        componentFactory =
          this.componentFactoryResolver.resolveComponentFactory(
            PasswordComponent
          );
        break;
      case 'textarea':
        componentFactory =
          this.componentFactoryResolver.resolveComponentFactory(
            TextareaComponent
          );
        break;
      case 'select':
        componentFactory =
          this.componentFactoryResolver.resolveComponentFactory(
            DropdownComponent
          );
        break;
      case 'radio':
        componentFactory =
          this.componentFactoryResolver.resolveComponentFactory(
            RadiobuttonComponent
          );
        break;
      case 'checkbox':
        componentFactory =
          this.componentFactoryResolver.resolveComponentFactory(
            CheckboxComponent
          );
        break;
      case 'button':
        componentFactory =
          this.componentFactoryResolver.resolveComponentFactory(
            ButtonComponent
          );
        break;
      case 'date':
        componentFactory =
          this.componentFactoryResolver.resolveComponentFactory(DateComponent);
        break;
      case 'number':
        componentFactory =
          this.componentFactoryResolver.resolveComponentFactory(
            NumberInputComponent
          );
        break;
      case 'range':
        componentFactory =
          this.componentFactoryResolver.resolveComponentFactory(RangeComponent);
        break;
      default:
        console.error('Unknown component type');
        break;
    }
    if (componentFactory) {
      componentRef = componentFactory.create(this.injector);
      componentRef.instance.buttonClass = this.buttonClass || 'btn btn-primary';
      Object.assign(componentRef.instance, formElementData);

      const rowIndex = this.gridSelectedCell.row;
      const colIndex = this.gridSelectedCell.col;
      if (!this.componentRefs[rowIndex]) {
        this.componentRefs[rowIndex] = [];
      }
      this.componentRefs[rowIndex][colIndex] = componentRef;
    }

    return componentRef;
  }

  mouseUp(
    event: any,
    rowIndex: number,
    colIndex: number,
    cellHeight: number,
    cellWidth: number
  ): void {
    console.log(
      rowIndex,
      colIndex,
      '=================================>row,col'
    );
    if (
      this.isCellSelected &&
      this.gridSelectedCell.row === rowIndex &&
      this.gridSelectedCell.col === colIndex
    ) {
      this.isCellSelected = false;
      this.gridSelectedCell = {
        row: rowIndex,
        col: colIndex,
        width: 0,
        height: 0,
        bgClr: '',
      };
    } else {
      this.gridSelectedCell = {
        row: rowIndex,
        col: colIndex,
        width: cellWidth,
        height: cellHeight,
        bgClr: 'pink',
      };
      this.isCellSelected = true;
    }
    console.log('eventtttttttttttttt', event);

    if (this.isCellSelected) {
      this.iconDropped.emit({ event: event });
    }

    console.log('selected==========================>', this.gridSelectedCell);
  }

  toggleSelection(index: number, type: 'row' | 'col') {
    if (type === 'row') {
      if (this.selectedRowIndexes.includes(index)) {
        this.selectedRowIndexes = this.selectedRowIndexes.filter(
          (row) => row !== index
        );
        this.selectedColIndexes = [];
      } else {
        this.selectedRowIndexes = [index];
        this.selectedColIndexes = [];
      }
    }
    console.log('row and column are clicked', type);
  }

  toggleColumnSelection(rowIndex: number, colIndex: number, event: MouseEvent) {
    event.stopPropagation();
    console.log(this.grid[rowIndex][colIndex], '---------------->in toggle');

    if (this.selectedRowIndexes.includes(rowIndex)) {
      const colIndexPosition = this.selectedColIndexes.indexOf(colIndex);
      if (colIndexPosition === -1) {
        this.selectedColIndexes.push(colIndex);
      } else {
        this.selectedColIndexes.splice(colIndexPosition, 1);
      }
    } else {
      this.selectedRowIndexes = [rowIndex];
      this.selectedColIndexes = [colIndex];
    }
    this.selectedInstancePosition = { rowIndex, colIndex };
    this.componentSelected.emit(this.grid[rowIndex][colIndex]);
  }

  updateComponentProperties(type: string, properties: any): void {
    console.log(type, 'in updateCOmponent Instance');
    // const { rowIndex, colIndex } = this.gridSelectedCell;
    const { row, col, width, height } = this.gridSelectedCell;
    if (!this.componentRefs[row]) {
      this.componentRefs[col] = [];
    }
    const instance = this.componentRefs[row][col]?.instance;

    if (instance) {
      console.log('Found instance:', instance);
      switch (type) {
        case 'label':
          const lblInstance = (instance as LabelsComponent).data[0];
          lblInstance.lbl = properties.lbl || 'Default lable';
          lblInstance.clr = properties.clr || '#000000';
          lblInstance.fntSz = properties.fntSz || '16px';
          lblInstance.fntWt = properties.fntWt || 'normal';
          lblInstance.fntStl = properties.fntStl || 'normal';
          lblInstance.fntFam = properties.fntFam || 'Arial';
          break;

        case 'text':
          const inputTextInstance = (instance as InputComponent).data[0];
          // Set common properties for all input types
          inputTextInstance.plchldr = properties.plchldr || 'Enter text';
          inputTextInstance.inputType = properties.inputType || 'text';
          inputTextInstance.type = properties.type || 'text';
          inputTextInstance.icon = properties.icon || '';
          inputTextInstance.wdt = properties.wdt || 'auto';
          inputTextInstance.ht = properties.ht || 'auto';
          inputTextInstance.brdrClr = properties.brdrClr || '';
          inputTextInstance.fntSz = properties.fntSz || '16px';
          inputTextInstance.fntWt = properties.fntWt || 'normal';
          inputTextInstance.fntStl = properties.fntStl || 'normal';
          inputTextInstance.fntFam = properties.fntFam || 'Arial';
          inputTextInstance.reqErrMsg =
            properties.reqErrMsg || 'This field is required';
          inputTextInstance.Size = properties.Size;

          // Type-specific properties
          switch (inputTextInstance.inputType) {
            case 'text':
              inputTextInstance.ptrn = properties.ptrn || '^[a-zA-Z0-9_]+$';
              inputTextInstance.ptrnErrMsg =
                properties.ptrnErrMsg ||
                'Field must contain only letters, numbers, and underscores';
              break;

            case 'password':
              inputTextInstance.ptrn =
                properties.ptrn ||
                '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$';
              inputTextInstance.ptrnErrMsg =
                properties.ptrnErrMsg ||
                'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character';
              inputTextInstance.minL = properties.minL || 5;
              inputTextInstance.maxL = properties.maxL || 50;
              break;

            case 'number':
              inputTextInstance.minL = properties.minL || 0;
              inputTextInstance.maxL = properties.maxL || 100;
              inputTextInstance.ptrn = properties.ptrn || '^[0-9]+$';
              inputTextInstance.ptrnErrMsg =
                properties.ptrnErrMsg || 'Only numbers are allowed';
              inputTextInstance.reqErrMsg =
                properties.reqErrMsg || 'Number is required';
              break;
          }
          break;

        case 'email':
          const emailInstance = (instance as EmailComponent).data[0];
          emailInstance.icon = properties.icon || '';
          emailInstance.plchldr = properties.plchldr;
          emailInstance.req = properties.req || true;
          emailInstance.fntSz = properties.fntSz
            ? properties.fntSz.toString()
            : '16';
          emailInstance.fntWt = properties.fntWt || ' ';
          emailInstance.fntStl = properties.fntStl || ' ';
          emailInstance.fntFam = properties.fntFam || ' ';
          emailInstance.maxL = properties.maxL || 50;
          emailInstance.minL = properties.minL || 5;
          emailInstance.Size = properties.Size;
          emailInstance.ptrn =
            properties.ptrn ||
            '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$';

          break;

        case 'textarea':
          const textAreaInstance = (instance as TextareaComponent).data[0];
          textAreaInstance.plchldr = properties.plchldr;
          textAreaInstance.row = properties.row || 5;
          textAreaInstance.col = properties.col || 5;
          textAreaInstance.fntSz = properties.fntSz || '16px';
          textAreaInstance.fntWt = properties.fntWt || 'normal';
          textAreaInstance.fntStl = properties.fntStl || 'normal';
          textAreaInstance.fntFam = properties.fntFam || 'Arial';
          textAreaInstance.req = properties.req || true;
          textAreaInstance.Size = properties.Size;
          break;

        case 'select':
          const dropdownInstance = (instance as DropdownComponent).data[0];
          dropdownInstance.plchldr = properties.plchldr;
          dropdownInstance.opts = properties.opts;
          dropdownInstance.slctdOpt = properties.slctdOpt || '';
          dropdownInstance.type = properties.type || 'dropdown';
          dropdownInstance.action = properties.action || '';
          dropdownInstance.req = properties.req || true;
          dropdownInstance.Size = properties.Size;
          break;

        case 'radio':
          const radioInstance = (instance as RadiobuttonComponent).data[0];
          radioInstance.lbl = properties.lbl || '';
          radioInstance.state = properties.state || 'enabled';
          radioInstance.type = properties.type || 'radio';
          radioInstance.text = properties.text || 'example';
          radioInstance.action = properties.action || 'Radio Action';
          radioInstance.fntSz = properties.fntSz || '16px';
          radioInstance.fntWt = properties.fntWt || 'normal';
          radioInstance.fntStl = properties.fntStl || 'normal';
          radioInstance.fntFam = properties.fntFam || 'Arial';
          radioInstance.req = properties.req || true;
          break;
        case 'range':
          const rangeInstance = (instance as RangeComponent).data[0];
          rangeInstance.minVal = properties.minVal || 0;
          rangeInstance.maxVal = properties.maxVal || 100;
          rangeInstance.step = properties.step || 1;
          rangeInstance.val = properties.val || 0;
          rangeInstance.type = properties.type || 'range';
          rangeInstance.state = properties.state || '';
          rangeInstance.req = properties.req || true;
          rangeInstance.Size = properties.Size;
          break;

        case 'button':
          const buttonInstance = (instance as ButtonComponent).data[0];
          (instance as ButtonComponent).buttonClass = properties.buttonType
            ? 'btn btn-' + properties.buttonType
            : this.buttonClass;
          buttonInstance.state = properties.state || '';
          buttonInstance.icon = properties.icon || '';
          buttonInstance.lbl = properties.lbl || 'Default Btn';
          buttonInstance.clr = properties.clr || 'white';
          buttonInstance.bgClr = properties.bgClr || '';
          buttonInstance.type = properties.type || 'button';
          buttonInstance.action = properties.action || '';
          buttonInstance.req = properties.req || '';
          buttonInstance.Size = properties.Size;
          buttonInstance.buttonStretch = properties.buttonStretch??false;
          break;

        case 'checkbox':
          const checkboxInstance = (instance as CheckboxComponent).data[0];
          checkboxInstance.state = properties.state || 'enabled';
          checkboxInstance.type = properties.type || 'checkbox';
          checkboxInstance.text = properties.text || 'example';
          checkboxInstance.action = properties.action || 'Radio Action';
          checkboxInstance.fntSz = properties.fntSz || '16px';
          checkboxInstance.fntWt = properties.fntWt || 'normal';
          checkboxInstance.fntStl = properties.fntStl || 'normal';
          checkboxInstance.fntFam = properties.fntFam || 'Arial';
          checkboxInstance.req = properties.req || '';
          checkboxInstance.chkd = properties.chkd || 'false';
          break;

        case 'date':
          const dateInstance = (instance as DateComponent).data[0];
          dateInstance.slctdDate = properties.slctdDate || '';
          dateInstance.maxD = properties.maxD || '';
          dateInstance.minD = properties.minD || '';
          dateInstance.req = properties.req || true;
          dateInstance.Size = properties.Size;
          break;

        default:
          console.error('Unknown component type');
          break;
      }

      if (this.grid[row] && this.grid[row][col]) {
        this.grid[row][col].type = type;
        this.grid[row][col].formElementData = { ...properties };
      }

      console.log('Updated grid:', this.grid);
    } else {
      console.error('No component instance found in the ViewRef');
    }
  }

  modifyGrid(action: 'add' | 'remove', type: 'row' | 'col') {
    if (action === 'add') {
      if (type === 'row') {
        const newRow = [
          {
            type: 'empty',
            label: 'Empty',
            height: this.defaultRowHeight,
            width: this.defaultColWidth,
          },
        ];
        this.grid.push(newRow);

        this.gridSelectedCell.row = this.grid.length - 1;
        this.gridSelectedCell.col = 0;
        this.gridSelectedCell.width = this.defaultColWidth;
        this.gridSelectedCell.height = this.defaultRowHeight;
      } else if (type === 'col') {
        const targetRow =
          this.selectedRowIndexes.length === 1
            ? this.selectedRowIndexes[0]
            : this.gridSelectedCell.row;
        let calculatedWidth =
          this.defaultColWidth / (this.grid[targetRow].length + 1);

        this.grid[targetRow].push({
          type: 'empty',
          label: 'Empty',
          height: this.defaultRowHeight,
          width: calculatedWidth,
        });

        this.gridSelectedCell.row = targetRow;
        this.gridSelectedCell.col = this.grid[targetRow].length - 1;
        this.gridSelectedCell.width = calculatedWidth;
        this.gridSelectedCell.height = this.defaultRowHeight;

        this.grid[targetRow].forEach((col) => {
          col.width = calculatedWidth;
        });
      }
      this.selectedRowIndexes = [];
      this.selectedColIndexes = [];
    } else {
      if (type === 'row') {
        if (
          this.gridSelectedCell.row >= 0 &&
          this.gridSelectedCell.row < this.grid.length
        ) {
          this.grid.splice(this.gridSelectedCell.row, 1);

          this.gridSelectedCell.row =
            this.grid.length > 0
              ? Math.max(this.gridSelectedCell.row - 1, 0)
              : -1;
        }
      } else if (type === 'col') {
        const targetRow = this.gridSelectedCell.row;
        if (
          targetRow >= 0 &&
          targetRow < this.grid.length &&
          this.grid[targetRow].length > 1
        ) {
          this.grid[targetRow].splice(this.gridSelectedCell.col, 1);

          this.gridSelectedCell.col =
            this.grid[targetRow].length > 0
              ? Math.max(this.gridSelectedCell.col - 1, 0)
              : -1;
        }
      }
    }
    console.log(this.grid, 'grid structure');
  }

  mergeFields(type: 'row' | 'col') {
    if (
      type === 'col' &&
      (this.selectedRowIndexes.length !== 1 ||
        this.selectedColIndexes.length < 2)
    ) {
      alert('Select exactly 1 row and at least 2 columns to merge.');
      return;
    }

    const indexes = this.selectedColIndexes.sort((a, b) => a - b);

    if (!indexes.every((index, i) => i === 0 || index === indexes[i - 1] + 1)) {
      alert('Selected columns must be contiguous for merging.');
      return;
    }

    const rowIndex = this.selectedRowIndexes[0];
    const row = this.grid[rowIndex];

    const mergedWidth = indexes.reduce(
      (sum, index) => sum + (row[index].width || 0),
      0
    );

    let mergedComponents: ComponentRef<any>[] | undefined;
    let instanceCount = 0;

    indexes.forEach((index) => {
      const cell = row[index];
      if (cell.type !== 'empty' && cell.componentRef) {
        instanceCount++;
        mergedComponents = mergedComponents || [];
        mergedComponents.push(cell.componentRef);
      } else if (cell.type === 'merged' && cell.mergedComponents) {
        instanceCount += cell.mergedComponents.length;
        mergedComponents = (mergedComponents || []).concat(
          cell.mergedComponents
        );
      }
    });

    if (instanceCount > 1) {
      alert(
        'Cannot merge. Only one instance is allowed across the selected cells.'
      );
      return;
    }

    const mergedField: Field = {
      type: 'merged',
      label: 'Merged',
      height: row[indexes[0]].height || this.defaultRowHeight,
      width: mergedWidth,
      mergedComponents: mergedComponents,
    };

    const newRow: Field[] = [];
    row.forEach((field, index) => {
      if (indexes.includes(index)) {
        if (index === indexes[0]) {
          newRow.push(mergedField);
          //   setTimeout(() => this.renderDynamicComponents(), 0);
        }
      } else {
        newRow.push({ ...field });
      }
    });

    this.grid[rowIndex] = newRow;
    this.selectedRowIndexes = [];
    this.selectedColIndexes = [];
  }

  add(): void {
    if (this.layoutindex != null) {
      this.loadGrid(this.layoutindex);
    }
  }

  loadGrid(index: number): void {
    this.http.get<any[]>('/assets/emptylayouts.json').subscribe(
      (layouts) => {
        if (layouts && layouts[index]) {
          const data = layouts[index];
          this.grid = layouts[index];
          for (let rindex = 0; rindex < data.length; rindex++) {
            const rowData = data[rindex];
            for (let cindex = 0; cindex < rowData.length; cindex++) {
              const columnData = rowData[cindex];
              this.gridSelectedCell = {
                row: rindex,
                col: cindex,
                width: columnData.width,
                height: columnData.height,
                bgClr: '',
              };
              if (columnData.formElementData) {
                this.loadComponentInstance(
                  columnData.formElementData,
                  columnData.type,
                  columnData.alignment
                );
              }
            }
          }
        } else {
          console.error('Invalid index or no layout found.');
          this.grid = [];
        }
      },
      (error) => {
        console.error('Error loading layouts:', error);
      }
    );
  }

  addToDraft(): any {
    const layoutData = this.grid;

    fetch('http://localhost:3000/add-layout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ layout: layoutData }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('Success:', data);
         alert(' new Layout added');
      })

      .catch((error) => {
        console.error('Error:', error);
      });

    return layoutData;
  }
}

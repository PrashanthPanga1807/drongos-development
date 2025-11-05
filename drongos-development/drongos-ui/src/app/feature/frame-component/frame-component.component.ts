import { DOCUMENT } from '@angular/common';
import { Component, ComponentFactoryResolver, ComponentRef, ElementRef, EventEmitter, Inject, Input, Output, SimpleChanges, ViewChild, ViewContainerRef } from '@angular/core';
import { ChangeDetectionStrategy } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { ButtonComponent } from '../../shared/forms/FormElements/button/button.component';
import { CheckboxComponent } from '../../shared/forms/FormElements/checkbox/checkbox.component';
import { LabelsComponent } from '../../shared/forms/FormElements/labels/labels.component';
import { RadiobuttonComponent } from '../../shared/forms/FormElements/radiobutton/radiobutton.component';
import { TextareaComponent } from '../../shared/forms/FormElements/textarea/textarea.component';
import { layoutsComponent } from '../../shared/layouts/layouts.component';
import { DropdownComponent } from '../../shared/forms/FormElements/dropdown/dropdown.component';
import { InputComponent } from '../../shared/forms/FormElements/input/input.component';


export type ResizeAnchorType =
  | 'top'
  | 'left'
  | 'bottom'
  | 'right';

export type ResizeDirectionType =
  | 'x'
  | 'y'
  | 'xy';

@Component({
  selector: 'app-frame-component',
  templateUrl: './frame-component.component.html',
  styleUrls: ['./frame-component.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default
})
export class FrameComponentComponent {
  width!: number;
  private layoutComponentRef1?: ComponentRef<layoutsComponent>;

  @Output() messageEvent = new EventEmitter<any>();

  @ViewChild('wrapper', { static: true, read: ElementRef })
  frameTemplate!: ElementRef<HTMLElement>;

  @Input() selectedIcon!: string;
  @Input() selectedAlignment!: string;
  @Input() groupButton!: { viewName: string, width: number, height: number, x: number, y: number }[];
  @ViewChild('resizeCorner') resizeCornerRef!: ElementRef;
  @ViewChild('wrapper') wrapperRef!: ElementRef;
  @ViewChild('topBar') topBarRef!: ElementRef;

  position: { x: number, y: number } = { x: 10, y: 10 };
  size: { w: number, h: number } = { w: 1000, h: 700 };
  lastPosition!: { x: number; y: number; };
  lastSize!: { w: number; h: number; };
  minSize: { w: number, h: number } = { w: 200, h: 400 };
  maxSize: { w: number, h: number } = { w: 2000, h: 800 };

  @ViewChild('formContainer', { read: ViewContainerRef, static: true }) formContainer!: ViewContainerRef;

  constructor(@Inject(DOCUMENT) private _document: Document,
    private _el: ElementRef,
    private resolver: ComponentFactoryResolver,
    private cdr: ChangeDetectorRef
  ) {
    this.size = { w: 1500, h: 857 };
    console.log('Constructor: Size initialized to', this.size);
  }

  ngOnInit(): void {
    const iconInfo = this.groupButton.find(icon => icon.viewName === this.selectedIcon);
    if (iconInfo) {
      this.size.w = iconInfo.width;
      this.size.h = iconInfo.height;
      console.log('ngOnINit: Size updated to', this.size);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('ngOnChanges triggered with changes:', changes);
    if (changes['selectedIcon'] && this.selectedIcon) {
      console.log('ngOnChanges: selectedIcon change detected:', this.selectedIcon);
      const iconInfo = this.groupButton.find(icon => icon.viewName === this.selectedIcon);
      if (iconInfo) {
        this.size.w = iconInfo.width;
        this.size.h = iconInfo.height;
        this.position.x = iconInfo.x;
        this.position.y = iconInfo.y;
        console.log("icon info", iconInfo)
        console.log(this.size)
        console.log('ngOnChanges: Size updated to', this.size);
      }
      else {
        this.size = { w: 1500, h: 857 };
        this.position = { x: 10, y: 10 };
        console.log('initializeSizeAndPosition: Default size and position set to', this.size, this.position);
      }
    }
  }

  startDrag($event: any): void {
    $event.preventDefault();
    const mouseX = $event.clientX;
    const mouseY = $event.clientY;

    const positionX = this.position.x;
    const positionY = this.position.y;

    const duringDrag = (e: { clientX: number; clientY: number; }) => {
      const dx = e.clientX - mouseX;
      const dy = e.clientY - mouseY;
      this.position.x = positionX + dx;
      this.position.y = positionY + dy;
      this.lastPosition = { ...this.position };
    };

    const finishDrag = (e: any) => {
      this._document.removeEventListener('mousemove', duringDrag);
      this._document.removeEventListener('mouseup', finishDrag);
    };

    this._document.addEventListener('mousemove', duringDrag);
    this._document.addEventListener('mouseup', finishDrag);
  }

  startResize($event: any, anchors: ResizeAnchorType[], direction: ResizeDirectionType): void {
    $event.preventDefault();
    const mouseX = $event.clientX;
    const mouseY = $event.clientY;
    const lastX = this.position.x;
    const lastY = this.position.y;
    const dimensionWidth = this.resizeCornerRef.nativeElement.parentNode.offsetWidth;
    const dimensionHeight = this.resizeCornerRef.nativeElement.parentNode.offsetHeight;

    const duringResize = (e: { clientX: number; clientY: number; }) => {
      let dw = dimensionWidth;
      let dh = dimensionHeight;
      if (direction === 'x' || direction === 'xy') {
        if (anchors.includes('left')) {
          dw += (mouseX - e.clientX);
        } else if (anchors.includes('right')) {
          dw -= (mouseX - e.clientX);
        }
      }
      if (direction === 'y' || direction === 'xy') {
        if (anchors.includes('top')) {
          dh += (mouseY - e.clientY);
        } else if (anchors.includes('bottom')) {
          dh -= (mouseY - e.clientY);
        }
      }

      if (anchors.includes('left')) {
        const newWidth = Math.max(Math.min(dw, this.maxSize.w), this.minSize.w);
        this.size.w = newWidth;
        this.position.x += this.size.w - newWidth;
        console.log('startResize (left): Width updated to', this.size.w);
      }

      if (anchors.includes('top')) {
        const newHeight = Math.max(Math.min(dh, this.maxSize.h), this.minSize.h);
        this.size.h = newHeight;
        this.position.y += this.size.h - newHeight;
        console.log('startResize (top): Height updated to', this.size.h);
      }

      if (anchors.includes('bottom') || anchors.includes('right')) {
        this.size.w = Math.max(Math.min(dw, this.maxSize.w), this.minSize.w);
        this.size.h = Math.max(Math.min(dh, this.maxSize.h), this.minSize.h);
        console.log('startResize (bottom/right): Size updated to', this.size);
      }

      this.lastSize = { ...this.size };
    };

    const finishResize = (e: any) => {
      this._document.removeEventListener('mousemove', duringResize);
      this._document.removeEventListener('mouseup', finishResize);
    };

    this._document.addEventListener('mousemove', duringResize);
    this._document.addEventListener('mouseup', finishResize);
  }

  loadLayout(type: any) {
    if (this.layoutComponentRef1) {
      this.layoutComponentRef1.destroy();
    }

    this.layoutComponentRef1 = this.formContainer.createComponent(layoutsComponent);
    this.layoutComponentRef1.instance.layoutItem = type;
  }

  formItemsArray: any[] = [];

  // createFormElement(newFormItem: any) {
  //   let componentRef;
  //   const formItem = { ...newFormItem };
  //   const defaultCssProperties = { ...formItem.cssProperties };
  //   switch (formItem.icon) {
  //     case 'TextArea':
  //       componentRef = this.formContainer.createComponent(TextareaComponent);
  //       componentRef.instance.rows = formItem.rows;
  //       componentRef.instance.cols = formItem.cols;
  //       componentRef.instance.placeholder = formItem.placeholder;
  //       componentRef.instance.name = formItem.name;
  //       componentRef.instance.cssProperties = { ...defaultCssProperties };
  //       break;
  //     case 'Label':
  //       componentRef = this.formContainer.createComponent(LabelsComponent);
  //       componentRef.instance.text = formItem.label;
  //       componentRef.instance.cssProperties = { ...defaultCssProperties };
  //       componentRef.instance.saveTextEvent.subscribe((updatedText: string) => {
  //         formItem.label = updatedText;
  //         console.log('Updated formItem:', formItem);
  //       });
  //       break;
  //     case 'Radio':
  //       componentRef = this.formContainer.createComponent(RadiobuttonComponent);
  //       componentRef.instance.radioInstance = formItem;
  //       componentRef.instance.cssProperties = { ...defaultCssProperties };
  //       componentRef.instance.saveTextEvent.subscribe((updatedText: string) => {
  //         formItem.label = updatedText;
  //         console.log('Updated formItem:', formItem);
  //       });
  //       break;
  //     case 'Checkbox':
  //       componentRef = this.formContainer.createComponent(CheckboxComponent);
  //       componentRef.instance.checkBoxInstance = formItem;
  //       componentRef.instance.cssProperties = { ...defaultCssProperties };
  //       componentRef.instance.saveTextEvent.subscribe((updatedText: string) => {
  //         formItem.label = updatedText;
  //         console.log('Updated formItem:', formItem);
  //       });
  //       break;
  //     case 'Input':
  //       componentRef = this.formContainer.createComponent(InputBoxComponent);
  //       componentRef.instance.type = formItem.type;
  //       componentRef.instance.cssProperties = { ...defaultCssProperties };
  //       componentRef.instance.placeholder = formItem.placeholder;
  //       break;
  //     case 'Button':
  //       componentRef = this.formContainer.createComponent(ButtonComponent);
  //       componentRef.instance.type = formItem.type;
  //       componentRef.instance.text = formItem.text;
  //       componentRef.instance.cssProperties = { ...defaultCssProperties };
  //       componentRef.instance.saveTextEvent.subscribe((updatedText: string) => {
  //         formItem.text = updatedText;
  //         console.log('Updated formItem:', formItem);
  //       });
  //       break;
  //     case 'Dropdown':
  //       componentRef = this.formContainer.createComponent(DropdownComponent);
  //       componentRef.instance.dropdownInstance = formItem;
  //       componentRef.instance.cssProperties={ ...defaultCssProperties };
  //       if (!formItem.Option || !Array.isArray(formItem.Option)) {
  //         console.error('formItem.Option is not a valid array:', formItem.Option);
  //         formItem.Option = [];
  //       }
  //       componentRef.instance.saveTextEvent.subscribe(({ text, index }) => {
  //         if (index >= 0 && index < formItem.Option.length) {
  //           formItem.Option[index] = text;
  //           console.log('Updated formItem options:', formItem.Option);
  //         } else {
  //           console.error('Invalid index for updating formItem options:', index);
  //         }
  //       });
  //       break;
  //     default:
  //       console.log("in default");
  //       return;
  //   }
  //   this.formItemsArray.push(formItem);
  //   console.log("Array--->", this.formItemsArray);
  // }

  // generateFormItemsJSON() {
  //   if (this.formItemsArray.length === 0) {
  //     return "no data";
  //   }

  //   const filteredFormItems = this.formItemsArray.map(item => {
  //     const { icon, iconLabel, ...filteredItem } = item;
  //     return filteredItem;
  //   });

  //   console.log(JSON.stringify(filteredFormItems, null, 2));
  //   return JSON.stringify(filteredFormItems, null, 2);
  // }

  createFormElement(newFormItem: any) {
    let componentRef: ComponentRef<any> | null = null;

    // Deep clone the form item to avoid shared references
    const formItem = JSON.parse(JSON.stringify(newFormItem));

    const newCssProperties = JSON.parse(JSON.stringify(formItem.cssProperties));

    switch (formItem.icon) {
      case 'TextArea':
        componentRef = this.formContainer.createComponent(TextareaComponent);
        componentRef.instance.rows = formItem.rows;
        componentRef.instance.cols = formItem.cols;
        componentRef.instance.placeholder = formItem.placeholder;
        componentRef.instance.name = formItem.name;
        componentRef.instance.cssProperties = newCssProperties;
        break;
      case 'Label':
        componentRef = this.formContainer.createComponent(LabelsComponent);
        componentRef.instance.text = formItem.label;
        componentRef.instance.cssProperties = newCssProperties;
        componentRef.instance.saveTextEvent.subscribe((updatedText: string) => {
          formItem.label = updatedText;
          console.log('Updated formItem for label:', formItem);
        });
        break;
      case 'Radio':
        componentRef = this.formContainer.createComponent(RadiobuttonComponent);
        componentRef.instance.radioInstance = formItem;
        componentRef.instance.cssProperties = newCssProperties;
        componentRef.instance.saveTextEvent.subscribe((updatedText: string) => {
          formItem.label = updatedText;
          console.log('Updated formItem:', formItem);
        });
        break;
      case 'Checkbox':
        componentRef = this.formContainer.createComponent(CheckboxComponent);
        componentRef.instance.checkBoxInstance = formItem;
        componentRef.instance.cssProperties = newCssProperties;
        componentRef.instance.saveTextEvent.subscribe((updatedText: string) => {
          formItem.label = updatedText;
          console.log('Updated formItem:', formItem);
        });
        break;
      case 'Input':
        componentRef = this.formContainer.createComponent(InputComponent);
        componentRef.instance.type = formItem.type;
        componentRef.instance.cssProperties = newCssProperties;
        componentRef.instance.placeholder = formItem.placeholder;
        break;
      case 'Button':
        componentRef = this.formContainer.createComponent(ButtonComponent);
        componentRef.instance.type = formItem.type;
        componentRef.instance.text = formItem.text;
        componentRef.instance.cssProperties = newCssProperties;
        componentRef.instance.saveTextEvent.subscribe((updatedText: string) => {
          formItem.text = updatedText;
          console.log('Updated formItem:', formItem);
        });
        break;
      case 'Dropdown':
        componentRef = this.formContainer.createComponent(DropdownComponent);
        componentRef.instance.dropdownInstance = formItem;
        componentRef.instance.cssProperties = newCssProperties;
        if (!formItem.Option || !Array.isArray(formItem.Option)) {
          console.error('formItem.Option is not a valid array:', formItem.Option);
          formItem.Option = [];
        }
        componentRef.instance.saveTextEvent.subscribe(({ text, index }: { text: string; index: number }) => {
          if (index >= 0 && index < formItem.Option.length) {
            formItem.Option[index] = text;
            console.log('Updated formItem options:', formItem.Option);
          } else {
            console.error('Invalid index for updating formItem options:', index);
          }
        });
        break;
      default:
        console.log("in default");
        return;
    }

    this.formItemsArray.push({
      formItem,
      ref: componentRef,
      cssProperties: newCssProperties 
    });

    console.log("Array--->", this.formItemsArray);

    this.addDeleteButton(componentRef);
    return componentRef;
  }


  deleteComponent(componentRef: ComponentRef<any>) {
    const index = this.formItemsArray.findIndex(item => item.ref === componentRef);
    if (index !== -1) {
      this.formItemsArray.splice(index, 1);
      componentRef.destroy();
      if (this.selectedComponentRef === componentRef) {
        this.selectedComponentRef = null; 
      }
    }
  }

  private addDeleteButton(componentRef: ComponentRef<any>) {
    const hostElement = componentRef.location.nativeElement;
    const deleteSymbol = document.createElement('div');
    deleteSymbol.textContent = '❌';
    deleteSymbol.className = 'delete-symbol';
    deleteSymbol.style.top = '8%'; 
    deleteSymbol.style.left = '12%';
    deleteSymbol.style.cursor = 'pointer';
    deleteSymbol.style.display = 'none';
    deleteSymbol.addEventListener('click', () => this.deleteComponent(componentRef));
    hostElement.style.position = 'relative';
    hostElement.style.display = 'flex';
    hostElement.appendChild(deleteSymbol);
    

  // Hide the delete symbol when not hovering
  hostElement.addEventListener('mouseout', () => {
      deleteSymbol.style.display = 'none';
  });
  hostElement.addEventListener('mouseover', () => {
    deleteSymbol.style.display = 'block';
});
  }
  
//   private addDeleteButton(componentRef: ComponentRef<any>) {
//     const hostElement = componentRef.location.nativeElement;
//     const deleteSymbol = document.createElement('div');
//     deleteSymbol.textContent = '❌';
//     deleteSymbol.className = 'delete-symbol';

//     // Set initial styles for the delete symbol
//     deleteSymbol.style.position = 'absolute';
//     deleteSymbol.style.top = '8%'; 
//     deleteSymbol.style.left = '12%';
//     deleteSymbol.style.cursor = 'pointer';
//     deleteSymbol.style.display = 'none';
//     deleteSymbol.addEventListener('click', () => this.deleteComponent(componentRef));

//     // Ensure the host element is positioned relative
//     hostElement.style.position = 'relative';
//     hostElement.style.display = 'flex';

//     // Append the delete symbol to the host element
//     hostElement.appendChild(deleteSymbol);

//     // Show the delete symbol on hover
//     hostElement.addEventListener('mouseover', () => {
//         deleteSymbol.style.display = 'block';
//     });

//     // Hide the delete symbol when not hovering
//     hostElement.addEventListener('mouseout', () => {
//         deleteSymbol.style.display = 'none';
//     });
// }


  selectedComponentRef: ComponentRef<any> | null = null;


  generateFormItemsJSON() {
    if (this.formItemsArray.length === 0) {
      return "no data";
    }

    const filteredFormItems = this.formItemsArray.map(item => {
      // Ensure item has properties before attempting to filter them out
      if (item && typeof item === 'object') {
        const { icon, iconLabel, ref, ...filteredItem } = item;
        return filteredItem;
      }
      return item;
    });

    // Check if the filtered array is empty
    if (filteredFormItems.length === 0) {
      return "no data";
    }

    const jsonString = JSON.stringify(filteredFormItems, null, 2);
    console.log(jsonString);
    return jsonString;
  }

}


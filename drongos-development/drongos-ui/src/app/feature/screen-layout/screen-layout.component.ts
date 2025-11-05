import { Component, ComponentFactoryResolver, ElementRef, QueryList, Renderer2, ViewChild, ViewChildren, ViewContainerRef } from "@angular/core";
import { interval, Subscription } from "rxjs";
import { DragDropDirective } from "../../shared/directives/drag-drop.directive";
import { DragmediaDirective } from "../../shared/directives/dragmedia.directive";
import { TemplateFormComponent } from "../../shared/forms/templateForms/template-form/template-form.component";
import { TypographyComponent } from "../../shared/typography/typography.component";
import { FrameComponentComponent } from "../frame-component/frame-component.component";


@Component({
  selector: 'app-screen-layout',
  templateUrl: './screen-layout.component.html',
  styleUrl: './screen-layout.component.scss'
})
export class ScreenLayoutComponent {
  isJsonGenerated: boolean = false;
  selectedAlignment:string='Vertical';

  constructor(private resolver: ComponentFactoryResolver,
    private renderer: Renderer2,
    private el: ElementRef,
    private componentFactoryResolver: ComponentFactoryResolver,
  ) { }

  icons: string[] = ['desktop-alt', 'tablet-alt', 'mobile-alt'];
  alignmentIcons: string[] = ['align-left', 'align-center', 'align-right', 'align-justify',];
  sideBarIcons1: string[] = ['plus', 'arrows-alt', 'expand'];
  view: any = true;
  sideBarIcons = [
    { viewName: 'plus' },
    { viewName: 'arrows-alt' },
    { viewName: 'expand' },
  ];
  groupButton = [
    { viewName: 'desktop-alt', width: 1500, height: 857, x: 0, y: 0 },
    { viewName: 'tablet-alt', width: 650, height: 857, x: 450, y: 0 },
    { viewName: 'mobile-alt', width: 400, height: 700, x: 590, y: 0 },
  ];
  @ViewChild('typoContainer', { read: ViewContainerRef })
  typoContainer!: ViewContainerRef;
  selectedIcon: string = this.icons[0];

  onIconSelected(icon: any) {
    this.selectedIcon = icon;
    if (this.selectedIcon == 'plus') {
      this.view = this.view ? false : true;
    }
    else if (this.selectedIcon == 'arrows-alt') {
      this.view = false;
    }
    else if (this.selectedIcon == 'expand') {
      this.view = false;
    }

    console.log("screen Layout-->", this.selectedIcon)
  }
  onClick(label: string) {
    const factory = this.resolver.resolveComponentFactory(TypographyComponent);
    const componentRef = this.Container.createComponent(factory);
    componentRef.instance.typographytype = label;
  }

  //=================Scroll Adjustment==================//
  @ViewChild('scrollableContent') scrollableContent!: ElementRef;
  @ViewChild('frameComponent') scrollFrameComponent!: FrameComponentComponent;

  private checkInterval = 1000;
  private intervalSubscription!: Subscription;

  checkHeight() {
    const element = this.scrollableContent.nativeElement;
    // if (element.scrollTop > 0) {
    //   this.scrollFrameComponent.size.w = 1481; 
    // } 

    // this.renderer.listen(element, 'scroll', () => {
    //   this.checkScrollbarVisibility();
    // });


    const isScrollable = element.scrollHeight > element.clientHeight;
    console.log(element.scrollHeight, "    ", element.clientHeight, "     ", isScrollable)

    if (isScrollable && this.scrollFrameComponent) {
      if( this.selectedIcon == 'desktop-alt')
      this.scrollFrameComponent.size.w = 1511;
      else if( this.selectedIcon == 'tablet-alt')
        this.scrollFrameComponent.size.w = 650;
      else( this.selectedIcon == 'mobile-alt')
        this.scrollFrameComponent.size.w = 400;
    }
  }

  startPeriodicCheck() {
    this.intervalSubscription = interval(this.checkInterval).subscribe(() => {
      this.checkHeight();
    });
  }

  //=================Accordian============================//

  showAccordion = false;

  toggleAccordion() {
    this.showAccordion = !this.showAccordion;
  }


  w = "260px";
  h = "60px";
  multiple = true;
  disabled: boolean = true;
  layoutItems = [
    {
      icon: 'empty-box',
      iconLabel: 'Layout1',
      grid: [
        { cols: 4, rows: 4, color: 'lightblue', text: 'A' },
      ]
    },
    {
      icon: 'column2_box',
      iconLabel: 'Layout2',
      grid: [
        { cols: 2, rows: 4, color: 'lightblue', text: 'A' },
        { cols: 2, rows: 4, color: 'lightgreen', text: 'B' },
      ]
    },
    {
      icon: 'column22_box',
      iconLabel: 'Layout3',
      grid: [
        { cols: 2, rows: 2, color: 'lightblue', text: 'A' },
        { cols: 2, rows: 4, color: 'lightgreen', text: 'B' },
        { cols: 2, rows: 2, color: 'lightcoral', text: 'C' },
      ]
    },
    {
      icon: 'column12_box',
      iconLabel: 'Layout4',
      grid: [
        { cols: 2, rows: 4, color: 'lightblue', text: 'A' },
        { cols: 2, rows: 2, color: 'lightgreen', text: 'B' },
        { cols: 2, rows: 2, color: 'lightcoral', text: 'C' },
      ]
    },
    {
      icon: 'column4_box',
      iconLabel: 'Layout5',
      grid: [
        { cols: 1, rows: 4, color: 'lightblue', text: 'A' },
        { cols: 1, rows: 4, color: 'lightgreen', text: 'B' },
        { cols: 1, rows: 4, color: 'lightpink', text: 'C' },
        { cols: 1, rows: 4, color: 'lightcoral', text: 'D' },
      ]
    },
    {
      icon: 'column41_box',
      iconLabel: 'Layout6',
      grid: [
        { cols: 3, rows: 2, color: 'lightblue', text: 'A' },
        { cols: 1, rows: 2, color: 'lightgreen', text: 'B' },
        { cols: 1, rows: 2, color: 'lightpink', text: 'C' },
        { cols: 3, rows: 2, color: 'lightcoral', text: 'D' },
      ]
    }
  ];

  mediaItems = [
    { icon: 'image', iconLabel: 'Image' },
    { icon: 'video', iconLabel: 'Video' },
  ]

  typographyItems = [
    { icon: 'TextBox', iconLabel: 'TextBox' },
    { icon: 'Heading', iconLabel: 'Heading' },
    { icon: 'TextLink', iconLabel: 'TextLink' }
  ]

  FormElements = [
    {
      icon: 'TextArea',
      iconLabel: 'TextArea',
      rows: 5,
      cols: 30,
      placeholder: 'Enter text here',
      name: 'textarea',
      cssProperties: {
        width: '300px',
        height: '100px',
        fontSize: '14px',
        color: '#000',
        backgroundColor: '#fff',
        border: '1px solid #ccc'
      }
    },
    {
      icon: 'Label',
      iconLabel: 'Label',
      label: '',
      cssProperties: {
        fontSize: '14px',
        color: '#000',
        display: 'inline-block',
        margin: '5px 0'
      }
    },
    {
      icon: 'Radio',
      iconLabel: 'Radio',
      label: 'Option 1',
      name: 'radio',
      value: 'default',
      attribute: '',
      cssProperties: {
        margin: '5px 10px',
        display: 'inline-block'
      }
      // Add other radio options here if needed
    },
    {
      icon: 'Checkbox',
      iconLabel: 'Checkbox',
      label: 'Option 1',
      name: 'checkbox',
      attribute: '',
      cssProperties: {
        margin: '5px 10px',
        display: 'inline-block'
      }
    },
    {
      icon: 'Input',
      iconLabel: 'Input',
      type: 'text',
      placeholder: 'Enter any value',
      cssProperties: {
        width: '200px',
        height: '30px',
        fontSize: '14px',
        color: '#000',
        backgroundColor: '#fff',
        border: '1px solid #ccc',
        padding: '5px'
      }
    },
    {
      icon: 'Button',
      iconLabel: 'Button',
      type: 'button',
      text: 'Submit',
      cssProperties: {
        width: '100px',
        height: '40px',
        fontSize: '16px',
        color: '#fff',
        backgroundColor: '#007bff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
      }
    },
    {
       icon: 'Dropdown',
       iconLabel:'Dropdown',
       name:'',
       id:'',
       Option:[],
       cssProperties: {
        width: '200px',
        fontSize: '16px',
        color: '#333',
        backgroundColor: '#f9f9f9',
        border: '1px solid #ccc'
      }
    }
  ];

  /* Template Forms */

  @ViewChild('Container', { read: ViewContainerRef, static: true })
  Container!: ViewContainerRef;
  addElement(type: string): void {
    const componentRef = this.Container.createComponent(TemplateFormComponent);
    componentRef.instance.formType = type;
  }

  //Layout starts
  @ViewChild('Container', { static: true }) layoutContainer!: FrameComponentComponent;
  addLayout(Labeltype: any): void {
    this.layoutContainer.loadLayout(Labeltype);
  }
  //Layout ends


  //Form ELements starts
  formElementsJson: any;
  @ViewChild('frameComponent', { static: true }) FormElementsContainer!: FrameComponentComponent;
  addFormElement(formItem: any): void {
    this.FormElementsContainer.createFormElement(formItem);
  }
  generateJSON() {
    this.isJsonGenerated = true;
    this.formElementsJson = this.FormElementsContainer.generateFormItemsJSON();
  }
  selectAlignment(value: string) {
    console.log('Selected Alignment:', value);
    this.selectedAlignment=value;
}
  //Form ELements ends


  //dragdrop start 

  
  @ViewChildren(DragDropDirective) draggableIcons!: QueryList<DragDropDirective>;
  @ViewChildren(DragmediaDirective) draggablemedia!: QueryList<DragmediaDirective>;

  @ViewChild('frameTemplate1', { static: false }) frameTemplate1!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    // Check if frameTemplate1 is initialized
    if (this.frameTemplate1) {
      this.draggableIcons.forEach((directive) => {
        directive.frame = this.frameTemplate1.nativeElement;
      });

      this.draggablemedia.forEach((directive) => {
        directive.frame = this.frameTemplate1.nativeElement;
      });
    } else {
      console.error('frameTemplate1 is not initialized');
    }
  }
  //dragdrop ends
}

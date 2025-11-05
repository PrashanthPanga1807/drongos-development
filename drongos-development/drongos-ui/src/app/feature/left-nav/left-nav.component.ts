import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'left-nav',
  templateUrl: './left-nav.component.html',
  styleUrl: './left-nav.component.scss'
})
export class LeftNavComponent {
  @Input() formElements: any[] = [];
  @Input() buttonTypes: any[] = [];
  @Output() selectedIcon:EventEmitter<any> =new EventEmitter<any>();
  @Output() selectedButton: EventEmitter<any> = new EventEmitter<any>();
 
  iconCliked(element:any,event:MouseEvent){
    console.log("clicked",element)
    this.selectedIcon.emit({element,event});
  }

  onDragStart(event: DragEvent, icon: any) {
    event.dataTransfer?.setData('text/plain', JSON.stringify(icon));
  }

  buttonClicked(button: any, event: MouseEvent) {
    this.selectedButton.emit({ element: button, event });
  }
}


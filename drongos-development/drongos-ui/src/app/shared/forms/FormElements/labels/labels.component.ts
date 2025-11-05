import { Component, EventEmitter, Input, Output } from '@angular/core';
import { LabelElement } from '../../../../feature/model/element-data';

@Component({
  selector: 'app-labels',
  templateUrl: './labels.component.html',
  styleUrl: './labels.component.scss'
})
export class LabelsComponent {
   data:Array<LabelElement>= [{
    state: "enabled",
    lbl: "Enter label value",
    clr: "black",
    type: "label",
    action: "Label",
    fntSz: "",
    fntWt: "",
    fntStl: "",
    fntFam: ""
}
];

  // text: string = 'Label'; 
  // @Output() saveTextEvent = new EventEmitter<string>(); 

  // isEditing: boolean = false; 

 
  // startEditing(): void {
  //   this.isEditing = true; 
  // }

 
  // stopEditing(): void {
  //   this.isEditing = false; 
  //   this.saveText(); 
  // }


  // saveText(): void {
  //   console.log('Text saved:', this.text); 
  //   this.saveTextEvent.emit(this.text); 
  // }

}

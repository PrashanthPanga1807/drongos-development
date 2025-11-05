import { Component, EventEmitter, Output } from '@angular/core';
import { DropdownElement } from '../../../../feature/model/element-data';

@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss'
})
export class DropdownComponent{
  data: Array<DropdownElement> = [
    {
      opts: [],
      slctdOpt: '-- Select --',
      type: '',
      action: '',
      plchldr: '',
      Size: 'form-control-sm'
    }
  ]
  // cssProperties: { [key: string]: string } = {};
  // dropdownInstance:any;

  // @Output() saveTextEvent = new EventEmitter();

  // isEditing: boolean = false;
  // editingText: string = '';
  // selectedOptionIndex: number | null = null;

  // onSelect(event: Event): void {
  //   const selectElement = event.target as HTMLSelectElement;
  //   const selectedIndex = selectElement.selectedIndex;

  //   if (selectedIndex >= 0) {
  //     this.selectedOptionIndex = selectedIndex;
  //     this.isEditing = true; 
  //   }
  // }
  
  // saveText(): void {
  //     if (this.selectedOptionIndex !== null && this.selectedOptionIndex >= 0
  //       && this.selectedOptionIndex < this.dropdownInstance.Option.length) {
  //         this.dropdownInstance.Option[this.selectedOptionIndex] = this.editingText;
  //         console.log('Updated option:', this.editingText);
        
  //         this.saveTextEvent.emit({ text: this.editingText, index: this.selectedOptionIndex });
          
  //         this.isEditing = false; 
  //         this.editingText = ''; 
  //         this.selectedOptionIndex = null; 
  //     } else {
  //         console.error('Selected option index is invalid:', this.selectedOptionIndex);
  //     }
  // }
}

import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss',
  //standalone:true
})
export class IconComponent {
  @Input() icon!:string;
}


import { 
  Directive, 
  ElementRef, 
  Renderer2, 
  OnInit,
  HostListener,
  HostBinding,
  Input } from '@angular/core';

@Directive({
  selector: '[highlightOnHover]'
})
export class HoverEffectDirective {

  constructor(
    private elementRef:ElementRef, 
    private renderer:Renderer2) { }
    
    ngOnInit(){
      this.color = this.defaultColor;
    }


    @Input() defaultColor!:string;
    @Input() highlight: string= 'lime';

    @HostBinding('style.color') color:string = this.defaultColor;


    @HostListener('mouseenter') mouseover(){
      this.renderer.setStyle(this.elementRef.nativeElement, 'background-color', 'rgba(255, 0, 0, 0.2)');

      this.color=this.highlight;
    }

    @HostListener('mouseleave') mouseleave(){
      this.renderer.setStyle(this.elementRef.nativeElement, 'background-color', 'transparent');
      this.color=this.defaultColor;
    }

}
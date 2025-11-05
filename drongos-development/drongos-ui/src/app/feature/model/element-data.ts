export interface BasicProperty {
  type: string;
  action: string;
}

export interface fontProperties {
  fntSz: string,
  fntWt: string | number,
  fntStl: string,
  fntFam: string,
}

export interface bootstrapFormFieldSize{
  Size:'form-control-lg'|'form-control-sm'|'form-control-default';
}

export interface buttonSize{
  Size:'btn-lg'|'btn-sm'|'btn';
}

export interface cellProperties extends BasicProperty{
  width:string;
  height:string;
  bgClr:string;
  borderClr:string;
}

export interface ElementButton extends BasicProperty,fontProperties,buttonSize {
  state: string;
  icon: string;
  lbl: string;
  clr: string;
  bgClr: string;
  buttonType: 'primary' | 'secondary' | 'outline'|'';
  req?: boolean;
  buttonStretch:boolean;
}

export interface CheckboxElement extends BasicProperty, fontProperties {
  state: string;
  text: string;
  chkd: boolean;
  req?: boolean;
}

export interface DatePickerElement extends BasicProperty,bootstrapFormFieldSize {
  slctdDate: string;
  minD? : string;
  maxD? : string;
  req? : boolean; 
  val :string;
}

export interface DropdownElement extends BasicProperty,bootstrapFormFieldSize {
  plchldr: string;
  opts: Array<string>;
  slctdOpt: string;
  req?: boolean;
}

export interface EmailInputElement extends BasicProperty, fontProperties,bootstrapFormFieldSize {
  plchldr: string;
  req?: boolean;
  minL?: number; 
  maxL?: number; 
  ptrn?: string; 
  icon: string;
}

export interface LabelElement extends BasicProperty, fontProperties {
  state: string;
  lbl: string;
  clr: string;
}

export interface RadioButtonElement extends BasicProperty, fontProperties{
  state: string;
  text: string;
  lbl: string;
  req?: boolean;
}

export interface RangeSliderElement extends BasicProperty,bootstrapFormFieldSize {
  state: string;
  minVal: number;
  maxVal: number;
  step: number;
  val: number;
  req?: boolean;
}

export interface TextAreaElement extends BasicProperty, fontProperties,bootstrapFormFieldSize {
  row: number;
  col: number;
  plchldr: string;
  req?: boolean;
}

export interface InputElement extends BasicProperty, fontProperties,bootstrapFormFieldSize {
  plchldr: string;
  inputType: 'text' | 'password' | 'number';
  wdt: string;
  ht: string;
  brdrClr: string;
  icon: string;
  req?: boolean;
  minL?: number;
  maxL?: number;
  ptrn?: string;
  ptrnErrMsg?:string;
  reqErrMsg?:string;
}



export interface PasswordElement extends BasicProperty,bootstrapFormFieldSize {
  plchldr: string;
  req: boolean;
  minL: number;
  maxL: number;
  shwPwd: boolean;
  val: string;
  icon: string;
  ptrn?:string;
  ptrnErrMsg?:string;
}

export interface NumberInputElement extends BasicProperty,bootstrapFormFieldSize {
  type: string;
  plchldr: string;
  action: string;
  val: string;
  icon: string;
  req?: boolean;
}

import { CheckboxElement } from "../../model/element-data";

export class CheckBoxInput {
  private _data: Array<CheckboxElement> = [{
    state: 'enabled',
    text: '',
    type: 'checkbox',
    action: 'CHECKBOX_SELECTED',
    chkd: false,
    req: false,
    fntSz: "",
    fntWt: "",
    fntStl: "",
    fntFam: ""
  }];
  

  public set data(v: Array<CheckboxElement>) {
  this._data = v;
  }

  public get data(): Array<CheckboxElement> {
    return this._data;
  }
}

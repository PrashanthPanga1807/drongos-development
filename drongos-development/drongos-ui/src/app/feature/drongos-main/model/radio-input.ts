import { RadioButtonElement } from "../../model/element-data";

export class RadioButtonInput {
  private  _data: Array<RadioButtonElement> = [{
    state: 'enabled',
    lbl: '',
    text: '', // Initialize the text property
    type: 'radio',
    action: 'RADIO_SELECTED',
    req: true,
    fntSz: "",
    fntWt: "",
    fntStl: "",
    fntFam: "",
  }];

  public  set data(v: Array<RadioButtonElement>) {
    this._data = v;
  }

  public  get data(): Array<RadioButtonElement> {
    return this._data;
  }
}

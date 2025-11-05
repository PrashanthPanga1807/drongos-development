import { ElementButton } from "../../model/element-data";

export class ViewPort {

  private static data: Array<ElementButton> = [
    {
      state: 'enabled', icon: 'fa-solid fa-diagram-successor', lbl: 'Add Row', buttonType: 'primary', clr: 'blue', bgClr: 'yellow',
      type: 'rightnavbutton',
      action: 'ADD_ROW',
      fntSz: "",
      fntWt: "",
      fntStl: "",
      fntFam: "",
      Size: "btn",
      buttonStretch: false,
    },
    {
      state: 'enabled', icon: 'fa-solid fa-diagram-predecessor fa-rotate-180', lbl: 'Remove Row', buttonType: 'primary', clr: 'blue', bgClr: 'yellow',
      type: 'rightnavbutton',
      action: 'REMOVE_ROW',
      fntSz: "",
      fntWt: "",
      fntStl: "",
      fntFam: "",
      Size: "btn",
      buttonStretch: false
    },
    {
      state: 'enabled', icon: 'fa-solid fa-diagram-successor fa-rotate-90', lbl: 'Add Col', buttonType: 'primary', clr: 'blue', bgClr: 'yellow',
      type: 'rightnavbutton',
      action: 'ADD_COL',
      fntSz: "",
      fntWt: "",
      fntStl: "",
      fntFam: "",
      Size: "btn",
      buttonStretch: false
    },
    {
      state: 'enabled', icon: 'fa-solid fa-diagram-predecessor fa-rotate-90', lbl: 'Remove Col', buttonType: 'primary', clr: 'blue', bgClr: 'yellow',
      type: 'rightnavbutton',
      action: 'REMOVE_COL',
      fntSz: "",
      fntWt: "",
      fntStl: "",
      fntFam: "",
      Size: "btn",
      buttonStretch: false
    },
    {
      state: 'enabled', icon: 'fa-solid fa-diagram-next fa-rotate-90', lbl: 'Merge Col', buttonType: 'primary', clr: 'blue', bgClr: 'yellow',
      type: 'rightnavbutton',
      action: 'MERGE_COL',
      fntSz: "",
      fntWt: "",
      fntStl: "",
      fntFam: "",
      Size: "btn",
      buttonStretch: false
    },

  ];

  public static set value(v: Array<ElementButton>) {
    ViewPort.data = v;
  }


  public static get value(): Array<ElementButton> {
    return ViewPort.data;
  }


}


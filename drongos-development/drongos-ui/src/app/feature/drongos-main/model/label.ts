import { LabelElement } from "../../model/element-data";

export class LabelInput{
    private  _data:Array<LabelElement>= [{
        state: "enabled",
        lbl: "Enter label value",
        clr: "black",
        type: "label",
        action: "Label_change",
        fntSz: "",
        fntWt: "",
        fntStl: "",
        fntFam: ""
    }
    ];

    get data(): Array<LabelElement> {
        return this._data;
    }


    set data(value: Array<LabelElement>) {
        this._data = value;
    }
    
}


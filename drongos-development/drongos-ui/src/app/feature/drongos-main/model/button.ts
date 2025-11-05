import { ElementButton } from "../../model/element-data";

 
export class ButtonInput {
    private  _data: Array<ElementButton> = [{
        action: "BUTTON_ENTERED",
        type: "button",
        state: "",
        icon: "",
        lbl: "Submit",
        clr: "",
        bgClr: "",
        buttonType: "",
        req: true,
        fntSz: "",
        fntWt: "",
        fntStl: "",
        fntFam: "",
        Size: "btn",
        buttonStretch: false
    }

    ];

    public set data(v: Array<ElementButton>) {
        this._data = v;
    }


    public get data(): Array<ElementButton> {
        return this._data;
    }

}


import { InputElement } from "../../model/element-data";

export class InputText{
    private  _data:Array<InputElement>= [{
        type: 'input',
        plchldr: 'Placeholder',
        inputType: 'text',
        action: 'SIZE',
        wdt: "",
        ht: "",
        brdrClr: "",
        icon: "",
        req: true,
        minL: 5,
        maxL: 50,
        ptrn: "",
        ptrnErrMsg: "",
        reqErrMsg: "",
        fntSz: "",
        fntWt: "",
        fntStl: "",
        fntFam: "",
        Size: "form-control-sm"
    }
    ];


    public set data(v : Array<InputElement>) {
        this._data = v;
    }
    
    
    public  get data() : Array<InputElement> {
        return this._data;
    }
    
}


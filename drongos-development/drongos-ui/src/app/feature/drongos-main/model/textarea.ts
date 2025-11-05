import { TextAreaElement } from "../../model/element-data";

export class TextArea{
    private _data: Array<TextAreaElement> = 
        [{
            type: 'textarea',
            plchldr: 'Enter Content',
            action: 'TEXT_AREA',
            row: 0,
            col: 0,
            req: true,
            fntSz: "",
            fntWt: "",
            fntStl: "",
            fntFam: "",
            Size: "form-control-sm"
        }];
   

    public set data(v: Array<TextAreaElement>) {
        this._data = v;
    }

    public get data(): Array<TextAreaElement> {
        return this._data;
    }
}
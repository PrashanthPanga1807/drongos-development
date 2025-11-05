import { EmailInputElement } from "../../model/element-data";

export class EmailInput {
    private _data: Array<EmailInputElement> = [{
        plchldr: 'Place Holder',
        req: true,
        type: 'email',
        action: 'EMAIL_ENTERED',
        minL: 5,
        maxL: 50,
        ptrn: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
        icon: "",
        fntSz: "",
        fntWt: "",
        fntStl: "",
        fntFam: "",
        Size: "form-control-sm"
    }

    ];

    public  set data(v: Array<EmailInputElement>) {
        this._data = v;
    }


    public  get data(): Array<EmailInputElement> {
        return this._data;
    }

}


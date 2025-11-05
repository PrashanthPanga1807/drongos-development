import { DatePickerElement } from "../../model/element-data";

export class DatePickerInput {
    private  _data: Array<DatePickerElement> = [{
        slctdDate: "2024-09-08",
        val: "",
        type: "date",
        action: "",
        minD: "2024-01-01",
        maxD: "2024-12-31",
        req: true,
        Size: "form-control-sm"
    }

    ];

    public set data(v: Array<DatePickerElement>) {
       
        this._data = v;
    }

    public  get data(): Array<DatePickerElement> {
       
        return this._data;
    }

}


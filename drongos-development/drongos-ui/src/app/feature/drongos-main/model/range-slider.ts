import { RangeSliderElement } from "../../model/element-data";

export class RangeSliderInput {
    private _data: Array<RangeSliderElement> = [{
        state: 'enabled',
        step: 1,
        val: 50,
        type: 'range',
        action: 'SLIDER_CHANGED',
        req: true,
        minVal: 0,
        maxVal: 100,
        Size: "form-control-sm"
    }];
 
    public set data(v: Array<RangeSliderElement>) {
        this._data = v;
    }

    public get data(): Array<RangeSliderElement> {
        return this._data;
    }
}

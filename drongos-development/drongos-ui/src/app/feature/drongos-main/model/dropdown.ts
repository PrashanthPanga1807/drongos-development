import { DropdownElement } from "../../model/element-data";

export class Dropdown {

    private _data: Array<DropdownElement> = [{
        type: 'dropdown',
        action: 'DROPDOWN_CHANGES',
        slctdOpt: 'Medium',
        opts: [],
        plchldr: "Select an option",
        req: true,
        Size: "form-control-sm"
    }];

    public set data(v: Array<DropdownElement>) {
        this._data = v;
    }
    public get data(): Array<DropdownElement> {
        return this._data;
    }
}
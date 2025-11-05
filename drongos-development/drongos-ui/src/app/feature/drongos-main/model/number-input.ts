import { EmailInputElement, NumberInputElement } from "../../model/element-data";

export class NumberInput{
    private static data: Array<NumberInputElement> = 
        [{
            type: 'number',
            plchldr: 'Enter number',
            action: 'NUMBER_INPUT',
            val: '100',
            icon: "",
            req: true,
            Size: "form-control-sm"
        }];
   
    public static set value(v: Array<NumberInputElement>) {
        NumberInput.data = v;
    }

    public static get value(): Array<NumberInputElement> {
        return NumberInput.data;
    }
}
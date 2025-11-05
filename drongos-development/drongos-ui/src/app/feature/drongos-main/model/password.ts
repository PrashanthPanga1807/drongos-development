import { PasswordElement } from "../../model/element-data";


export class PasswordInput{
    private static data: Array<PasswordElement> = 
        [{
            type: 'password',
            plchldr: 'Enter password',
            action: 'PASWORD_INPUT',
            val: "A*123456*B",
            req: true,
            minL: 8,
            maxL: 10,
            shwPwd: false,
            icon: "",
            ptrn: "",
            ptrnErrMsg: "",
            Size: "form-control-sm"
        }];

    public static set value(v: Array<PasswordElement>) {
        PasswordInput.data = v;
    }

    public static get value(): Array<PasswordElement> {
        return PasswordInput.data;
    }
}
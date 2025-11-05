import { cellProperties,  } from "../../model/element-data";

export class cellDetails {

  private static _data: Array<cellProperties> = [{
      bgClr: "",
      type: "empty",
      action: "",
      width: "",
      height: "",
      borderClr: ""
  }];

    public static get data(): Array<cellProperties> {
        return cellDetails._data;
    }
    public static set data(value: Array<cellProperties>) {
        cellDetails._data = value;
    }
}

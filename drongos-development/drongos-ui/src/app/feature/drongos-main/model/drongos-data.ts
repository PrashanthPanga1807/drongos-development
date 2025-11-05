export interface RadioOption {
  label: string;
  value: string;
}

export interface CssFrameworkOptions {
  [key: string]: Array<RadioOption>;
}

export interface FormTypeOptions {
  [key: string]: Array<RadioOption>;
}

export interface DrongosDataStructure {
  label: string;
  type: string;
  options: Array<RadioOption>;
  cssFrameworks: CssFrameworkOptions;
  formTypes: FormTypeOptions;
  selectedFramework: string | null;
  selectedCssFramework: string | null;
  selectedFormType: string | null;
}

export class DrongosData {
  private static data: DrongosDataStructure = {
    label: 'Select JavaScript Framework',
    type: 'selection',
    options: [
      { label: 'Angular', value: 'Angular' },
      { label: 'React', value: 'React' }
    ],
    cssFrameworks: {
      Angular: [
        { label: 'Bootstrap', value: 'Bootstrap' },
        { label: 'Angular Material', value: 'Angular Material' }
      ],
      React: [
        { label: 'Bootstrap', value: 'Bootstrap' },
        { label: 'Material UI', value: 'Material UI' }
      ]
    },
    formTypes: {
      Angular: [
        { label: 'Reactive Form', value: 'Reactive' },
        { label: 'Template Form', value: 'Template-Driven' }
      ],
      React: [
        { label: 'Controlled', value: 'Controlled' },
        { label: 'Uncontrolled', value: 'Uncontrolled' },
        { label: 'React Hook', value: 'React Hook' }
      ]
    },
    selectedFramework: null,
    selectedCssFramework: null,
    selectedFormType: null
  };

  public static set value(v: DrongosDataStructure) {
    DrongosData.data = v;
  }

  public static get value(): DrongosDataStructure {
    return DrongosData.data;
  }
}
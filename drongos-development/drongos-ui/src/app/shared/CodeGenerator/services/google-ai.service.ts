import {
  HttpClient,
  HttpErrorResponse,
  HttpParams,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { nameMap } from '../../../feature/model/nameMap';

@Injectable({
  providedIn: 'root',
})
export class GoogleAiService {
  // private apiKey = environment.googleAiApiKey   AIzaSyBfdyUz9gGsq7Z1zOBUDf1QLyBuKybx9eQ;
  //mine----------  >>> private apiKey = 'AIzaSyCAvDhkDoyOgxI2OH9UoxG9tuSruXRHB5g';
  private apiKey = 'AIzaSyAsfiYRlPU21WQ9A5j-IXyGN6XRMznLe14';
  //AIzaSyBfdyUz9gGsq7Z1zOBUDf1QLyBuKybx9eQ
  //private apiKey = 'AIzaSyDc-ZE_eRA9rw2Be0v2hgqXdFWafmLI8D8';
  private apiUrl =
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent';

  withLines: boolean = true;

  constructor(private http: HttpClient) {}

  generateLayoutCode(JsonData: any): Observable<any> {
    const params = new HttpParams().set('key', this.apiKey);
    const modifiedJsonData = this.replaceAbbreviations(JsonData);

    const jsonData = JSON.parse(modifiedJsonData);

    // Framework-specific variables
    const isAngular = jsonData.javaScriptFramework === 'Angular';
    const selectedFormType = jsonData.formType;
    const selectedCssFramework = jsonData.cssFramework;

    const body = {
      contents: [
        {
          parts: [
            {
              text: `Generate component code based on the following criteria and JSON input:
Input JSON:
${JSON.stringify(modifiedJsonData)}

Requirements:
- JavaScript Framework: ${jsonData.javaScriptFramework}
- CSS Framework: ${jsonData.cssFramework} 
- Form Implementation: ${jsonData.formType}

Code Generation Guidelines:

1. File Structure
   Make sure each part of the code is clearly separated with proper syntax and file naming conventions based on the chosen framework. 
   Generate three separate files:
   ${
     isAngular
       ? `
   - TypeScript: code-generator-output.component.ts
   - HTML: code-generator-output.component.html
   - SCSS: code-generator-output.component.scss
   `
       : `
   - JSX: code-generator-output.tsx
   - CSS: code-generator-output.css
   `
   }

2. Component File Requirements:
NO backticks should be present at starting or ending of file.
${
  isAngular
    ? `
   A. Component Setup
      - Add @Component decorator with metadata:
        selector: 'app-code-generator-output'
        templateUrl: './code-generator-output.component.html'
        styleUrls: ['./code-generator-output.component.scss']
      - Export class named CodeGeneratorOutputComponent implements OnInit
      - Include all necessary imports, interfaces, decorators, and life cycle hooks (Component, OnInit, etc.)
    
   B. Form Implementation
      - ***Avoid storing JSON data in .ts file. Instead, extract the values directly from the JSON and write them into the HTML.
      - Ensure variable names in TypeScript are distinct from template reference variables and also keys of any object in .ts shouldnt be same as that of the template reference variables.
      - ***Given JSON data is only for building template not for adding in .ts file
      ${
        selectedFormType === 'Template-Driven'
          ? `
      Template-Driven Form:
      - Create a form object to hold all form values with two-way data binding. 
      - Ensure form object name differs from HTML form template reference variable
      - Include onSubmit method that accepts form parameter: onSubmit(form: NgForm)
      - Check form validity using form.valid
      - Log success message and reset form using form.resetForm() after submission
      - Log error message if form is invalid
      - ***Don't use ngFor loop in the template
     
      `
          : selectedFormType === 'Reactive'
          ? `
      Reactive Form:
      - Use FormBuilder for form initialization
      - Create strongly-typed form controls
      - Implement getters for form controls: get f() { return this.formGroup.controls; }
      - Include onSubmit method with form validation logic
      - Use optional chaining (?.) for safe null handling
      - ***Don't use ngFor loop in the template
      `
          : ''
      }

      Important:
       - ***Avoid storing JSON data in .ts file. Instead, extract the values directly from the JSON and write them into the HTML 
     
  `
    : `
   A. Component Setup
      - Create a functional component using TypeScript
      - Use proper file extension: .tsx
      - Import necessary dependencies:
        - React, { useState, useRef } from 'react'
        - CSS modules or styling framework
      - Define TypeScript interfaces for props and state
      - ***Export the component as default
    
   B. Form Implementation
     ${
       selectedCssFramework === 'Bootstrap'
         ? `
           ${
             selectedFormType === 'Controlled'
               ? `
              ***Kindly dont include the input JSON any where in the final output form code.
CORE REQUIREMENTS:
Create a functional React component with controlled form state
Use plain useState hooks (no react-hook-form)
Handle form validation without external libraries
Use Bootstrap for styling
Include neccessary imports from react like useState,ChangeEvent,FormEvent.
Implement complete TypeScript support
 
 
Interfaces:
Create three TypeScript interfaces to handle form data(FormData), validation errors(Errors), and field touch(Touched) status.
All form fields are included as keys for these 3 interfaces.
The guidelines below specify how to define the types for each key based on the form input types.

FormData Interface:
Use string for text, number, email, password, textarea and radio inputs.
Use boolean for checkbox inputs.
Use string for select inputs (or string[] if it's multi-select).
 
Errors Interface:
All keys in the Errors interface have a type of string.
These keys correspond to form fields and are used for storing validation messages.
 
Touched Interface
***All keys in the Touched interface have a type of boolean.
These keys correspond to form fields and are used for tracking whether a field has been touched or not with boolean value.
 
STATE MANAGEMENT:
Create three state objects using useState:
formData: For field values
errors: For validation messages
touched: For field interaction tracking
 
Initialize state objects with default values(string:'',boolean:false) and its type as above interfaces and strictly follow the data type for keys as i gave you:
 
 
EVENT HANDLERS:
Create 3 event handlers.
handleChange:
Destructure event object to extract the name, value, and type properties.
Update formData state with new values based on input changes and type as below.
 setFormData({ ...formData, [name]: type === 'checkbox' ? (event.target as HTMLInputElement).checked : value });
Clears any existing validation error for the field by updating the errors state with empty strings for the corresponding field key.handleBlur: Mark field as touched and call validateField(field as keyof FormData)
 
handleBlur:
Marks the field as "touched" in the touched state when the input loses focus.
Call the validateField function for the field that triggered the blur event, i.e validateField(field as keyof FormData)
 
handleSubmit:
Prevents the default form submission behavior.
Calls validateField for all fields to ensure all validations are checked.
If there are no validation errors, submits the form and resets formData, touched, and errors states.
Create a boolean variable named isFormValid and use it to manage the disabled property of the button.
isFormValid: This variable checks if all form fields are valid by ensuring there are no errors and all fields have values. It returns a boolean value (true if valid, false if not).
 
validateField:
Validates a single field based on its name (key in the formData state) the function received.
Use a switch statement to handle the validation of each field individually.
For each case, you should check the conditions and set the appropriate error message using setErrors.
Example:  setErrors({ ...errors, FieldName: "Error Message" });
 
VALIDATION REQUIREMENTS:
 
Validate on:
Field blur
Form submission
***Value change (clear errors) in handleChange
 
Check for:
Required fields
Pattern matching
Length constraints
 
Only show errors after field is touched
 
 
FORM LAYOUT:
Main container:
Bootstrap container class
White background
Large padding
rounded corners
Shadow effect
 
Field structure:
Dont include JSON anywhere in the code.
Row wrapper for each row from JSON
Column divisions based on colMd
Margin bottom spacing
Label + icon +Input + Error message grouping
Include label and icon only if it exists in JSON for each col.
 
Handle icon integration:
          For fields with non-empty icon property in JSON, wrap the input in an input-group structure
          Place icon in an input-group-text span before the form control
          Use the icon string from JSON as the className for an i tag
          Skip icon wrapper completely if icon string is empty
           <i className="iconName"></i>
 
Input types:
For each 'type' in JSON:
text → <input type="text">
email → <input type="email">
password → <input type="password">
radio → <input type="radio">
checkbox → <input type="checkbox">
select → <select>
textarea → <textarea>
 
STYLING RULES:
Apply Bootstrap classes:
form-control for inputs
form-label for labels
text-danger for errors
Generated Form Should be responsive.
 
Use JSON properties for:
Font sizes (fntSz)
Font weights (fntWt)
Colors (clr)
Custom styles
button className
 
FIELD GENERATION:
For each row:
Create row div
 
for each col:
Generate fields based on type
 
Include ALL properties:
placeholder
required status
min/max length
pattern
custom styling
 
 
ERROR HANDLING:
Show error messages when Field is touched AND Validation fails
 
Use Bootstrap invalid-feedback class
Apply is-invalid class to invalid fields
 
SUBMISSION:
Disable submit button based on isFormValid value:
Show success message on valid submit
Clear form after successful submission
 
EXAMPLE IMPLEMENTATION STRUCTURE:
const MyForm = () => {
  // State declarations
  // Event handlers
  // Validation logic
  return (
    <form className='container shadow-lg bg-white p-5'>
     
    </form>
  );
};
IMPORTANT NOTES:
***Kindly dont include the input JSON any where in the final output form code.
avoid using keyof when accessing Object.keys(objectName), as TypeScript may not require explicit type assertions if the keys directly match the properties of Object.
Use FieldNames type union for field names instead of string indexing.
Always use type assertions with Object.keys().
Properly type event handlers for all input types.
Use explicit interface properties instead of index signatures.
Ensure null checks where needed.
Avoid optional chaining in required properties.
Use type-safe iteration methods.
Implement proper error handling with TypeScript support.
Do NOT include JSON in the component file.
Generate all fields, implement all validation rules, and follow proper TypeScript practices.
Maintain proper indentation and include error handling for all fields.
ERROR PREVENTION:
 
Never use index signatures ([key: string]: string).
Always use type assertions when iterating over object keys.
Properly type event handlers.
Use union types for field names.
Avoid optional chaining for required properties.
Use explicit typing for all state and functions.
              `
               : selectedFormType === 'Uncontrolled'
               ? ` Form Implementation - Uncontrolled Form:
       Do not include ${JSON.stringify(modifiedJsonData)} in the code.
       Do nod add any data related to the JSON in form control code.
       Add Validations for all the fields in the form when touched and clicked outside.
            
      - Form Setup:

        Initialization and Imports:
         - Always include imports for necessary hooks:
         - import React, { useRef, useState } from 'react';
         - Import and Initialize useRef:
            const formRef = useRef<HTMLFormElement>(null);
         - Use useRef for each form input field with proper typing:
            const inputRefs = {
              field1: useRef<HTMLInputElement>(null),
              field2: useRef<HTMLInputElement>(null),
              submitButton: useRef<HTMLButtonElement>(null),
            };
          - Ref Typing for Specific Elements:
              Separate refs (firstNameRef, lastNameRef, emailRef, phoneRef, cityRef, countryRef, getStartedButtonRef... stc) for different input typeslike: HTMLInputElement, HTMLSelectElement, HTMLButtonElement... etc.
                    const firstNameRef = useRef<HTMLInputElement>(null);
           
          - Validation Logic: Added validation for each field (first name, last name, email, phone, city, country... etc), and error messages are displayed when the form is submitted with invalid data.
     
          - State Handling:

          - Use useState hooks for form validation and error tracking:         
          - const [isValid, setIsValid] = useState(true);
          - const [formErrors, setFormErrors] = useState<Record<string, string>>({});
          - const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({});

          
          
      - Form Structure:

        Form Container:
        - Always use a container class with shadow and padding for styling: 
           <div className="container shadow-lg bg-white p-5 fs-5 mt-5">
        - Form Element with onSubmit Handler:
           <form ref={formRef} onSubmit={handleSubmit}>
        - Input Fields with useRef:
            Ensure each field has the correct ref and validation styling:
            Use onBlur to mark the field as touched and trigger validation.

      - Validation Handling:

        - Form Submission and Validation:
        - Define a handleSubmit function to check input values using useRef:
        - The submit or login or register buttons should be diabled by default and it must be enabled only when all the entered data is correct. And when all the data entered is correct then the button should be enabled.
        - Display validation errors for each field in the form based on the rules and error messages provided in the JSON structure. Use the requiredErrorMessage for required fields and patternErrorMessage for fields with a pattern. 
        - Add Validations for all the fields in the form when touched and clicked outside.
        - If you need to maintain a more generic approach or want to avoid explicit typing for each element, use type assertions when passing the refs:
            <input ref={inputRefs.filednname as React.RefObject<HTMLInputElement>}

        - Blur Handling for Validation:
        - Track touched fields using handleBlur to show error messages only after focus is lost:         
              const handleBlur = (fieldName: string) => {
                setTouchedFields({ ...touchedFields, [fieldName]: true });
              };

        - Error Display:
          - Display validation errors using Bootstrap's invalid feedback styles:    
              {touchedFields.field1 && formErrors.field1 && (
                <div className="invalid-feedback d-block">{formErrors.field1}</div>
              )}

        - Button Handling:
          - Use disabled={!isValid} to prevent form submission when there are validation errors:
              <button ref={inputRefs.submitButton} type="submit" className="btn btn-primary" disabled={!isValid}>
                Submit
              </button>

        - For style binding, if a style property holds a string value, enclose it inside single quotes. Example: [style.property]="'StringValue'"
        - Add custom validation rules and error messages in the JSON structure.
        - Add spacing between every element in the form.
  `
               : selectedFormType === 'React Hook'
               ? ` 
              Controlled Form:
        ***Kindly dont include the input JSON any where in the final output form code.      Dont include this "const jsonData = {}"
 Form Configuration
            Create a type-safe form using useForm hook with these settings:
              - mode: 'onTouched'
              - criteriaMode: 'all'
              - defaultValues from JSON
              - Proper error and validation state tracking
              - Submit handler implementation
            Initialise form as below, Example:
                const { stateVariable, handleSubmit, formState: { errors } } = useForm<FormData>({
                  mode: "onTouched",
                  defaultValues: {
                    // fields from JSON
                  }
                })
      - Impliment handleSubmit method and log the form data upon form submission.
      - Declare a variable to determine whether the submit button should be disabled or not based on condition below
        Object.keys(errors).length > 0;
     
      Form Structure Requirements:
      - Return forms Jsx in the functional component.
     1. Container Layout:
        Wrap form in: <div className="container shadow-lg bg-white p-5 fs-5 mt-5">
        Use form tag with: <form onSubmit={handleSubmit(onSubmit)}>
    2.Bootstrap Grid Classes:
        row class for each row
        col-md-{colMd} for columns based on JSON width
       Example:
             <div class="row">
            <div class="col-md-3">
 
    3.Form Groups:
        Add "mb-3" class to each form group
        Use form-label class with htmlFor on labels
        Implement input-group wrapper.
    4.Field Generation Rules:
     For each and every field, ensure the following:
        Proper Label: Use the <label> element with the correct htmlFor attribute linking to the field's name.
        ****Field Type: Render all the input element (<input>, <select>, <textarea>, etc.) depending on the field type defined in the JSON.
        Validation: Apply validation rules like required, minLength, maxLength, pattern, etc., as specified in the JSON configuration.
       
        For dropdowns, use options array from JSON
        Every form field (e.g., text inputs, select dropdowns, radio buttons, checkboxes) must be dynamically generated based on the field type configuration in the JSON.
        For radio buttons, handle name attribute only in form state handling function.
        Avoid duplicating the name attribute on the input elements.
 
        Handle icon integration:
          For fields with non-empty icon property in JSON, wrap the input in an input-group structure
          Place icon in an input-group-text span before the form control
          Use the icon string from JSON as the className for an i tag
          Skip icon wrapper completely if icon string is empty
          <i className="iconName"></i>
          Include only valid jsx tags,keywords etc.
 
        Field Validation Rules:
        Dont use html or browser validations instead rely on hook form validations.
          Implement form controls with proper validation:
          Apply register function with validation rules from JSON
          Include only the validation rules specified in JSON (required, pattern, min/max length)
          Add 'is-invalid' class to form control when field has errors
          Display validation error messages in invalid-feedback div below the form control
          Error messages should come from the validation rules in JSON
    5. Field Alignment:
          Based on justifyColumnContent key in JSON:
          left: <div className="d-flex justify-content-start">
          center: <div className="d-flex justify-content-center">
          right: <div className="d-flex justify-content-end">
          If not specified: omit alignment classes
    6. Button Implementation:
         If the buttonStretch key in the JSON is true, the class w-100 should be added to the button's class list ('btn btn-primary w-100').
          If buttonStretch is false or not specified in the JSON, do not include the w-100 class, and the button's class should remain 'btn btn-primary'.
          const isButtonDisabled = Object.keys(errors).length > 0;
          <button
          type="submit"
          className={btn btn-primary}
          disabled={isButtonDisabled}
          {buttonText}
          </button>
    7. Styling
           If styles need to be applied for field, use
          style={{ propertyName: propertyValue}}
           Skip width/height style properties if empty or auto in JSON
           Generated Form Should be responsive.
     
     Important Notes:
***Generate a full form with all fields from the provided JSON. Do not use any placeholder comments or shortcuts like {/* ... other fields similarly */}. Instead, generate explicit code for each individual form field based on the JSON data, ensuring that all fields are included and fully implemented in the form without skipping any.          Dont include JSON in tsx file instead directly write the values in jsx.
          Generate every single field from JSON without exception and without skipping them.
          Include all styling properties specified in JSON
          Maintain proper indentation and formatting in the output
          Every field must have proper validation as specified in JSON
          Handle all edge cases for each field type
         

            
              `
               : ''
           }
         `
         : selectedCssFramework === 'Material UI'
         ? `
           ${
             selectedFormType === 'Controlled'
               ? `
               CORE REQUIREMENTS:
Create a functional React component with controlled form state.
Use plain useState hooks (no react-hook-form).
Handle form validation without external libraries.
Use Material-UI for styling.
Include necessary imports from React like useState, ChangeEvent, FormEvent.
Implement complete TypeScript support.
Interfaces:
Create three TypeScript interfaces to handle form data(FormData), validation errors(Errors), and field touch(Touched) status.
All form fields are included as keys for these 3 interfaces.
The guidelines below specify how to define the types for each key based on the form input types.

FormData Interface:
Use string for text, number, email, password, textarea and radio inputs.
Use boolean for checkbox inputs.
Use string for select inputs (or string[] if it's multi-select).
 
Errors Interface:
All keys in the Errors interface have a type of string.
These keys correspond to form fields and are used for storing validation messages.
 
Touched Interface
***All keys in the Touched interface have a type of boolean.
These keys correspond to form fields and are used for tracking whether a field has been touched or not with boolean value.
 
STATE MANAGEMENT:
Create three state objects using useState:
formData: For field values
errors: For validation messages
touched: For field interaction tracking
 
Initialize state objects with default values(string:'',boolean:false) and its type as above interfaces and strictly follow the data type for keys as i gave you:
 
 
EVENT HANDLERS:
Create 3 event handlers.
handleChange:
Destructure event object to extract the name, value, and type properties.
Update formData state with new values based on input changes and type as below.
 setFormData({ ...formData, [name]: type === 'checkbox' ? (event.target as HTMLInputElement).checked : value });
Clears any existing validation error for the field by updating the errors state with empty strings for the corresponding field key.handleBlur: Mark field as touched and call validateField(field as keyof FormData)
 
handleBlur:
Marks the field as "touched" in the touched state when the input loses focus.
Call the validateField function for the field that triggered the blur event, i.e validateField(field as keyof FormData)
 
handleSubmit:
Prevents the default form submission behavior.
Calls validateField for all fields to ensure all validations are checked.
If there are no validation errors, submits the form and resets formData, touched, and errors states.
Create a boolean variable named isFormValid and use it to manage the disabled property of the button.
isFormValid: This variable checks if all form fields are valid by ensuring there are no errors and all fields have values. It returns a boolean value (true if valid, false if not).
 
validateField:
Validates a single field based on its name (key in the formData state) the function received.
Use a switch statement to handle the validation of each field individually.
For each case, you should check the conditions and set the appropriate error message using setErrors.
Example:  setErrors({ ...errors, FieldName: "Error Message" });
 
VALIDATION REQUIREMENTS:
 
Validate on:
Field blur
Form submission
***Value change (clear errors) in handleChange
 
Check for:
Required fields
Pattern matching
Length constraints
 
Display validation errors only after a field has been touched, or if the submit button is pressed without any prior interaction with the fields.

FORM LAYOUT: Main container:
Use Container, Paper, and Box components from Material-UI.
Use Container with the following styles:
            position: 'absolute', 
            top: '50%',           
            left: '50%',          
            transform: 'translate(-50%, -50%)',
White background.
Medium padding.
Rounded corners.
Shadow effect.

Field structure:
***Use latest Material UI component for layout
            Use Grid for row and column layouts.
             Use <Grid container spacing={2}> for rows.
             For columns, use <Grid item xs={colMd} sm={colMd} md={colMd}> based on the JSON's column width.
              Example: <Grid container spacing={2}>
                        <Grid item xs={12} sm={6} md={3}>
                             {/* Field content */}
                             Material-UI components for input fields based on 'type' in JSON:
                                text → <TextField type="text">
                                email → <TextField type="email">
                                password → <TextField type="password">
                                radio → <RadioGroup>
                                checkbox → <Checkbox>
                                select → <Select>
                                date -> <DatePicker>
                                textarea → <TextareaAutosize>
                        </Grid>
                     </Grid>

Based on the size specified in the JSON (form-control-sm for small, form-control-lg for large, and form-control for medium), ensure that the form fields adjust their sizes accordingly.

Handle icon integration:
If icon key in JSON has empty string or undefined dont include any code related to icons in the form.
Use Material UI icons from @mui/icons-material dynamically for fields with a non-empty icon property in JSON:
                   Wrap the icon in <InputAdornment> with position from JSON (start or end).
                   Ensure the correct icon component is imported and used.
                   Example: 
                   <InputAdornment position="start">
                          {/* Dynamic Material UI icon based on JSON icon name */}
                    </InputAdornment>

STYLING RULES: 
Apply Material-UI classes for FormControl, FormLabel, and FormHelperText for grouped fields.
Button for the form submission.
Apply custom styles using Material-UI's sx prop or makeStyles.
When the selected 'type' in the JSON is 'textarea', apply a 5px border radius in the styling and conditionally set the border to 1px solid #d32f2f if there's an error (touched.coverLetter && errors.coverLetter), otherwise set it to 1px solid #ccc."
Based on the size key in the JSON:
For TextFields:
If "size" is "form-control-sm", set size="small".
If "size" is "form-control" or "form-control-lg", omit the size attribute.
For Buttons:
If "size" is "form-control-sm", set size="small".
If "size" is "form-control-lg", set size="large".
For "form-control", set size="medium".
Based on buttonStretch key in JSON, apply the fullwidth prop.
If buttonClass contains the word 'outline', use the variant 'outlined'. Otherwise, use 'contained'.Similarly, map other Bootstrap colors to their corresponding colors in material ui or CSS.

ERROR HANDLING:
Show error messages when the field is touched AND validation fails.
Use FormHelperText with the error prop.
Apply the error prop to invalid fields.

SUBMISSION:
***Disable the submit button based on isFormValid value.
Show success message on valid submission.
Clear form after successful submission.

EXAMPLE IMPLEMENTATION STRUCTURE:
import React, { useState, ChangeEvent, FormEvent } from 'react';
import { Container, Grid, TextField, Checkbox, RadioGroup, FormControl, FormControlLabel, Radio, Select, MenuItem, Button, Paper, Box, FormHelperText, InputAdornment, Icon } from '@mui/material';

const MyForm = () => {
  // State declarations
  // Event handlers
  // Validation logic

  return (
    <Container maxWidth="md" >
      <Paper elevation={3}>
        <Box p={5} sx={{ bgcolor: 'white', borderRadius: 2, boxShadow: 3 }}>
          <form>
            {/* Generate fields dynamically */}
            {/* After each (label+formField+error) giving  some margin bottom value*/}
            <Button type="submit" variant="contained" color="primary">Submit</Button>
          </form>
        </Box>
      </Paper>
    </Container>
  );
};

IMPORTANT NOTES:
Do not include the input JSON in the component file.
**Include only the fields from the JSON that contain valid, non-empty values.
Ensure that the icon property is explicitly checked to avoid rendering an icon if the property is either missing or an empty string.
Avoid using index signatures.
Use union types for field names.
Use explicit typing for all state and functions.
Ensure proper TypeScript support and Material-UI integration. `
               : selectedFormType === 'Uncontrolled'
               ? `
               
 
#### CORE REQUIREMENTS:
- **Use uncontrolled form components** with useRef hooks for managing input values.
- Handle **form validations manually** using React and basic TypeScript.
- Use **Material-UI** for styling.
- Implement validation errors on:
  - Field blur (when a field is left without entering valid data).
  - Form submission (when fields are invalid or empty).
- Do **not use external libraries** for validation or state management.  
- Ensure full **TypeScript support** with interfaces for validation and form fields.  
- ALways choose 'CodeGeneratorOutput' this as the const for the file.
- If there are any icons usage in the JSON input add those icons to the given filed in the form code also.
---

### TYPESCRIPT INTERFACES:
1. **Errors Interface**:  
   - Defines validation errors for all fields.  
   - All keys correspond to form fields and are of type string.  

   Example:  
    
   interface Errors {
     firstName: string;
     email: string;
     password: string;
   }
   

2. **Touched Interface**:  
   - Tracks whether each field has been touched.  
   - All keys correspond to form fields and are of type boolean.  
   - Always use boolean for the all the fields in the interface of touched.
   Example:  
    
   interface Touched {
     firstName: boolean;
     email: boolean;
     password: boolean;
   }
   
3. ICON INTEGRATION:
If the JSON input contains properties for icons (e.g., an icon class or name), ensure the icons are rendered inside the corresponding form field.
For Material-UI fields, use the InputProps property with startAdornment to add the icons.
Example:
 
 InputProps={{
  startAdornment: (
    <i className="fa fa-icon-class" style={{ marginRight: "8px" }}></i>
  ),
}}

4. Field Structure:

Use Grid for layout with proper spacing between fields.
Material-UI components for inputs:
TextField for text, email, and phone inputs.
TextareaAutosize for multi-line text inputs.
FormHelperText for validation messages.
Align fields dynamically using Material-UI's grid system.
---

### COMPONENT REQUIREMENTS:
1. **State Declarations**:
   - errors: Object with error messages for invalid fields.
   - touched: Object tracking the "touched" state of fields.  

   Example:  
    
   const [errors, setErrors] = useState<Errors>({ firstName: '', email: '', password: '' });
   const [touched, setTouched] = useState<Touched>({ firstName: false, email: false, password: false });
   

2. **Refs for Input Fields**:
   - Use useRef for each form field.
   - Example:  
      
     const firstNameRef = useRef<HTMLInputElement>(null);
     const emailRef = useRef<HTMLInputElement>(null);
     const passwordRef = useRef<HTMLInputElement>(null);
     

3. **Validation Logic**:
   - **Field validation** (triggered on blur):
     - Validate individual fields using a validateField function.
     - Example:  
        
       const validateField = (name: keyof Errors) => {
         const value = refs[name].current?.value || '';
         let error = '';
         switch (name) {
           case 'email':
             error = /\S+@\S+\.\S+/.test(value) ? '' : 'Invalid email';
             break;
           case 'password':
             error = value.length >= 8 ? '' : 'Password must be at least 8 characters';
             break;
           default:
             error = value.trim() ? '' : 'Field is required';
         }
         setErrors((prev) => ({ ...prev, [name]: error }));
       };
       

   - **Form validation** (triggered on submit):
     - Validate all fields on form submission.  
     - Prevent submission if there are errors.  

4. **Event Handlers**:
   - handleBlur:  
     - Mark the field as touched and validate it.
      
     const handleBlur = (name: keyof Errors) => {
       setTouched((prev) => ({ ...prev, [name]: true }));
       validateField(name);
     };
     

   - handleSubmit:  
     - Validate all fields and submit if no errors.  
     - Reset the form on success.
      
     const handleSubmit = (event: FormEvent) => {
       event.preventDefault();
       const newErrors = { ...errors };
       for (const field in refs) {
         validateField(field as keyof Errors);
       }
       if (Object.values(newErrors).every((err) => !err)) {
         // Form is valid, submit data
         alert('Form submitted successfully!');
         resetForm();
       }
     };
     

---
 WHen the property size is defined then fill it with either small or medium not any other.

### FORM LAYOUT:
1. **Main Container**:
Use Container, Paper, and Box components from Material-UI.
   1. Container Layout
          Wrap the form inside a Material UI <Box> component and center it using Flexbox layout with the display="flex", alignItems="center", and justifyContent="center" properties.
          And also keep the Box component center in the web page.
          Use the <Paper> component for the form wrapper with elevation and rounded corners, and apply padding and font size using the sx prop for consistent styling.
          Ex: <Box display="flex" justifyContent="center" alignItems="center"  sx={{height: '100vh',width: '100vw',margin: 0,}}>
                        <Paper elevation={24} sx={{ padding: '2rem',fontSize: '1.25rem',marginTop: '2rem',backgroundColor: '#fff',width: '100%',maxWidth: '600px'}}>             
                                   <form onSubmit={handleSubmit(onSubmit)}>
                                         {/* Your Material UI form components go here */}
                                    </form>
                        </Paper>
              </Box>
     

2. **Form Fields**:
   - Use Material-UI components:
     - **TextField** for inputs (type=text, type=email, etc.).
     - **Checkbox** for boolean values.
     - **RadioGroup** for radio options.
     - **Select** for dropdown menus.
   - Apply FormHelperText for displaying error messages.
   - Handle validation errors using error and helperText props in TextField.
   - Example:
      
     <TextField
       label="First Name"
       inputRef={firstNameRef}
       error={touched.firstName && !!errors.firstName}
       helperText={touched.firstName && errors.firstName}
       onBlur={() => handleBlur('firstName')}
       variant="outlined"
       fullWidth
     />
     

3. **Submit Button**:
   - Disable the button if there are validation errors.
   - Example:
      
     <Button
       type="submit"
       variant="contained"
       color="primary"
       disabled={!isFormValid}
     >
       Submit
     </Button>
     
 4. When the property size is defined then fill it with either small or medium not any other.
     (property) size?: OverridableStringUnion<"small" | "medium", TextFieldPropsSizeOverrides> 

 5. When there's an inpust field meant only for numbers then only nimbers should be taken as input in them not any other characters.

 6. When there is an undefined error like Type 'string | undefined' is not assignable to type 'string | null'.
    Type 'undefined' is not assignable to type 'string | null'
    To resolve this, use safely coerce undefined to null using the nullish coalescing operator (??). This ensures value is either a string or explicitly null.

 7. 
               
               
               
               `
               : selectedFormType === 'React Hook'
               ? ` 
              Generate a controlled form in React using React Hook Form and Material UI that adheres to the following specifications:
              1.Form Configuration  
                Set up a type-safe form using the useForm hook from react-hook-form with these 
                  settings:
                    mode: onTouched
                    criteriaMode: all
                    defaultValues: specify form fields From provided JSON data
                Implement a submit handler to log the form data on submission.
                Track validation errors and disable the submit button if there are any errors: Object.keys(errors).length > 0.
                Initialize the form as follows:
                const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
                      mode: 'onTouched',
                      defaultValues: { // fields from JSON},
                      });
              2.Form Layout and Structure
                Use Material UI's <Box> component to center the form with display="flex", alignItems="center", and justifyContent="center".
                Wrap the form in a <Paper> component with elevation, rounded corners, and padding for a styled look:
                   <Box display="flex" justifyContent="center" alignItems="center" sx={{ height: '100vh', width: '100vw', margin: 0 }}>
                           <Paper elevation={24} sx={{ padding: '2rem', fontSize: '1.25rem', marginTop: '2rem', backgroundColor: '#fff', width: '100%', maxWidth: '600px' }}>
                                 <form onSubmit={handleSubmit(onSubmit)}>
                                             {/* Material UI form components go here */}
                                 </form>
                           </Paper>
                   </Box>
              3.Grid Layout
                Use Material UI’s <Grid> component to structure the form layout:
                      Rows: <Grid container spacing={2}>
                      Columns: <Grid item xs={12} sm={6} md={colMd}> for column width from JSON data.
              4.Form Field Generation and Structure
                ***Generate a full form with all fields from the provided JSON.implement every field explicitly with complete code, proper validation, error handling, and styling (no placeholder comments or {/* ... */} shortcuts).
                size:
                   If "size" is "form-control-sm", set size="small".
                   If "size" is "form-control" or "form-control-lg", omit the size attribute.
                Use Material UI icons from @mui/icons-material dynamically for fields with a non-empty icon property in JSON:
                   Wrap the icon in <InputAdornment> with position from JSON (start or end).
                   Ensure the correct icon component is imported and used.
                    <InputAdornment position="start">
                          {/* Dynamic Material UI icon based on JSON icon name */}
                    </InputAdornment>
                Do not skip the icon for any field if the JSON specifies an icon for that field. Ensure all icons are the same size for consistency.
                Do not display an icon for a field if the json does not specify an icon for that field.
              5.Validation
                 Apply validation rules (required, minLength, maxLength, pattern) via register based on JSON.
                 If a field has errors, pass error={!!errors.fieldName} to the input and display error messages below using <FormHelperText>, pulling messages from JSON for all fields.
                 Ensure that validation error messages are displayed consistently for all fields, including select, email, and other input types.
                 **Ensure the email field includes validation for a specific pattern, and display an error message if the entered email does not match the required format.
              6.Field Types and Components
                 Use appropriate Material UI components:
                   Text fields: <TextField>
                   Dropdowns: <Select> with options array from JSON.
                   Radio buttons: <RadioGroup> with object("fieldName") for form control.do not specify name attribute on RadioGroup component.
                   Text areas: use <TextareaAutosize> for textarea inputs. Apply a 5px border radius, and set the border to 1px solid #d32f2f when the input is invalid. Display an error message below the textarea, and ensure the styling updates dynamically based on validation state.
                   Date: use DatePicker.
                        Example: <Grid item xs={12} md={4}>
                                    <Typography sx={{ color: 'black', fontSize: 20, fontFamily: 'Verdana' }}>Date of Birth</Typography>
                                           <LocalizationProvider dateAdapter={AdapterDayjs}>
                                               <Controller name="dateOfBirth" control={control} rules={{ required: "This field is required" }} render={({ field }) => (
                                                       <DatePicker {...field} slotProps={{
                                                                    textField: {
                                                                        fullWidth: true,
                                                                        error: !!errors.dateOfBirth,
                                                                        helperText: errors.dateOfBirth?.message
                                                                       }
                                                                     }}
                                                           />
                                                        )}
                                                       />
                                            </LocalizationProvider>
                                  </Grid>  
                     
              7.Field Alignment
                 Use justifyColumnContent from JSON to control alignment:
                     <Box sx={{ display: 'flex', justifyContent: justifyColumnContent === 'left' ? 'flex-start' : justifyColumnContent === 'center' ? 'center' : justifyColumnContent === 'right' ? 'flex-end' : undefined }}>
                             {/* Form field content */}
                      </Box>
              8.Submit Button
                    If buttonClass contains the word 'outline', use the variant 'outlined'. Otherwise, use 'contained'.Similarly, map the colors to their corresponding colors in material ui.
                    Use handleSubmit from React Hook Form to handle form submission.
                    Disable the button if there are validation errors by checking the isButtonDisabled variable."
                    Apply the fullWidth prop to the button if buttonStretch is true in the JSON. If buttonStretch is not true, do not specify the fullWidth prop.
                    size:
                       If "size" is "form-control-sm", set size="small".
                       If "size" is "form-control-lg", set size="large".
                       For "form-control", set size="medium".
              9.Styling
                    Use the sx prop for inline styling based on JSON data.
                    Skip any width/height properties that are empty or set to auto in JSON.
              Important Notes:
                     Avoid including JSON directly in the .tsx file.
                     Generate every single field from JSON without placeholders.
                     No placeholder comments: Do not skip fields; all fields from JSON should be fully rendered.
                     Handle validation rules, alignment, and icon integration as described, ensuring error-free functionality.
                     ***Generate a full form with all fields from the provided JSON.implement every field explicitly with complete code, proper validation, error handling, and styling (no placeholder comments or {/* ... */} shortcuts).
                     React form where EVERY field from the provided JSON must have consistent implementation including: proper label, placeholder text, validation rules, error message, required/optional status, and styling - enforce this consistency across ALL fields without exception.
                     **Ensure responsiveness for the form and all elements within it using material UI.
                    
                          `
               : ''
           }
          `
         : ''
     }

      Common Requirements:
      - Avoid storing JSON data in the component file
      - Extract values directly from JSON for form generation
      - Ensure proper TypeScript typing throughout
      - Handle form validation and error display
      - Implement responsive design using CSS framework classes
`
}

3. Template File Requirements:
NO backticks should be present at starting or ending of file.
Use same colors and styling as specified in JSON.
  ${
    selectedCssFramework === 'Bootstrap'
      ? `
   A. Layout Structure (Bootstrap)
      - Use container class when JSON container is true: class="container shadow-lg bg-white p-5 fs-5"
      - Use Bootstrap grid classes:
        - row class for each row
        - col-md-{colMd} for columns based on JSON width

      ${
        selectedFormType === 'Template-Driven'
          ? `
      Form Tag Creation:
        - Create form tag with template reference: <form #formName="ngForm" (ngSubmit)="onSubmit(formName)">
        - Avoid iteration methods like *ngFor to generate the form elements

      Form Control Elements:
        - Handle different element types based on JSON 'type'
        - Wrap each form control within a form-group class
        - Apply properties from JSON
        - Use placeholder attribute for "placeholder"
        - Set required attribute based on "required"
        - Apply minLength and maxLength attributes
        - Set pattern attribute using "pattern"

      Data Binding and Model Handling:
        - Add ngModel binding for each input: [(ngModel)]="formData.fieldName"
        - Add name attribute matching the ngModel binding

      Icon Handling:
            - If the 'icon' key is empty or null, do not create any extra space or divs for the icon.
            - else if the 'icon' key from JSON holds any value then 
                Introduce a new div and use the input-group Bootstrap class. Inside this div, introduce another div with the input-group-text Bootstrap class and place the <i> tag, for example: <i class="font-awesome icon class"></i>. 

      Validations:  
         - Use Template Reference Variables: Implement template reference variables using the syntax #formField="ngModel" for each form field to access their validation state.
         - Access Validation States Using String Notation: Utilize string notation to check validation states (e.g., formField.errors?.['required']). This ensures type safety and avoids property access errors.
         - Apply Bootstrap Alert Classes: Enclose all error messages within appropriate Bootstrap alert classes (e.g., class="alert alert-danger") for consistent styling and visual clarity.
         - Implement Error Display Logic: Display error messages only when the field is invalid and has been either touched or marked as dirty. Use conditions like *ngIf="formField.invalid && (formField.touched || formField.dirty)" to control visibility.
         
      
      Form Submission:
        Important Points:
            - ***Avoid object possibly null errors by checking if object exists before accessing it.
            - Ensure that variable names in TypeScript are distinct from template reference variable names (#field). Avoid using the same names for both.
            - Group all ngModel variables under a single form object in TypeScript and ensure the form object name differs from the template reference variable.
            - ***If label or icon doesnt have any values apart from "" in JSON, please dont occupy space for them and dont use your own values.
            - Ensure that HTML template doesnt contain any parse errors.

          Styles:
           - ***For style binding, if a style property holds a string value, enclose it inside single quotes. Example: [style.property]="'StringValue'".
           - ***If a label exists, wrap both the label and the form control together and apply the p-2 Bootstrap class to maintain consistent padding around the entire unit. If a label does not exist, apply p-2 directly to the form control to ensure spacing around it.
           - If buttonStretch key value is true, then use the "w-100" Bootstrap class for buttons along with other classes.
           - Align label,form control dynamically based on the justifyColumnContent key in the JSON. Use Bootstrap’s grid system and alignment utilities.
                Introduce a new <div> to contain the form control, allowing for proper alignment. In this div, use the following Bootstrap classes based on the JSON justifyColumnContent(key) value:
                Use d-flex justify-content-start for left alignment for the form field.
                Use d-flex justify-content-center for center alignment.
                Use d-flex justify-content-end for right alignment.
                If justifyColumnContent is not provided, dont add any bootstrap class related to alignment and also dont include d-flex.
         `
          : selectedFormType === 'Reactive'
          ? `
      React Form (Bootstrap):
        Form Tag Creation:
          - Create form using reactive form binding: <form [formGroup]="formName" (ngSubmit)="onSubmit()">
          - Avoid iteration methods

        Form Control Elements:
          - Generate form fields based on JSON structure
          - Use square bracket notation for property access
          - Use optional chaining for null safety
          - Handle different element types
          - Apply Bootstrap classes and spacing

        Data Binding:
          - Use formControlName matching FormGroup keys
          - Ensure consistency between component and template

        Validations:
          - Apply Angular validators
          - Use Bootstrap alert classes for error messages
          - Show errors when invalid and touched/dirty

         Form Submission:
        **After submitting the form and logging in console if form is valid display the form keys and values in a tabular form in HTML.
     
         Styles:
           - ***For style binding, if a style property holds a string value, enclose it inside single quotes. Example: [style.property]="'StringValue'".
           - ***If a label exists, wrap both the label and the form control together and apply the p-2 Bootstrap class to maintain consistent padding around the entire unit. If a label does not exist, apply p-2 directly to the form control to ensure spacing around it.
           - If buttonStretch key value is true, then use the "w-100" Bootstrap class for buttons along with other classes.
           - Align label,form control dynamically based on the justifyColumnContent key in the JSON. Use Bootstrap’s grid system and alignment utilities.
                Introduce a new <div> to contain the form control, allowing for proper alignment. In this div, use the following Bootstrap classes based on the JSON justifyColumnContent(key) value:
                Use d-flex justify-content-start for left alignment for the form field.
                Use d-flex justify-content-center for center alignment.
                Use d-flex justify-content-end for right alignment.
                If justifyColumnContent is not provided, dont add any bootstrap class related to alignment and also dont include d-flex.
        `
          : ''
      }`
      : selectedCssFramework === 'Angular Material'
      ? ` 

      ***Use only Angular Material for styling by leveraging its built-in components and layout features, such as <mat-card>, flex layouts and Angular Material themes.
      
      A.Layout Structure (Angular Material)
      - Use Angular Material's fxLayout directives for responsiveness. Wrap the <mat-card> with a parent container using fxLayout="column" and fxLayoutAlign="center center". Apply fxFlex to the <mat-card> for dynamic width adjustments (fxFlex="0 1 auto" with breakpoints like fxFlex.xs="90%"). Use mat-grid-list or fxFlex for form fields to align and scale based on screen size. Ensure proper padding and spacing for fields with Material's responsive utilities.
      - **Wrap the form inside a <mat-card> and dynamically size the card based on the form's content. Use width: 80% for proper scaling, with internal padding set to 16px. Center the card with a parent container styled as display: flex; align-items: center; justify-content: center; height: 100vh;. Ensure the <mat-card> adjusts to fit the form snugly without excess space, while maintaining responsiveness. The form should align neatly inside with no overflow issues.Do not specify max-width,min-wdth for form.
      - Begin with a <form> tag using ngForm to bind the form to the Angular component. Example: <form #formName="ngForm" (ngSubmit)="onSubmit(formName)">.
      - Use Flexbox for form and formcontrol alignments based on json.(fxLayout,fxFlex etc).
      - get the details like how many columns were there for each row from JSON and then apply [fxFlex] with some percentage not exactly the percentage from JSON,So that my form feilds shouldn't be conjusted.
      - Ensure all input fields in a row utilize their colMD values to occupy the full row length, maintaining consistent sizing and proper alignment across the form.
      - For example, if colMd is 12, apply [fxFlex] as 100%.
      - For other colMd values, calculate [fxFlex] width proportionally based on colMd from JSON to divide columns evenly, ensuring proper alignment.
      - Use custom css for padding and margin.
      - Don't miss the heading for the form based on alignment in json.
      - Check if both label and input are present. If both are present, structure them as follows: <mat-label>Field Name</mat-label>
                                                                                                   <mat-form-field></mat-form-field>
      - If only an input is present in each column, structure as: <mat-form-field><mat-label>Field Name</mat-label></mat-form-field>
      - Apply minimal padding around each input box to prevent overlap, ensuring adequate but compact spacing in a single-column layout.
      - Ensure labels are aligned consistently with their corresponding input boxes, maintaining even alignment for a clean and organized form layout.
      - ***Avoid using icon names such as fa fa-lock for icon positioning. Instead, use Angular Material icons like mail and person if specified in the JSON.
      - ***Style 'mat-form-field' with 100% width.
      - ***If the 'mat-form-field' enclosed in a div tag then style the div with 100% width.
      - Ensure that code blocks are complete. If using the "@" character, replace it with &#64; to avoid errors and render correctly.
      
       ${
         selectedFormType === 'Template-Driven'
           ? `
       Form Tag Creation:
      - Create a form tag with a template reference: <form #formReference="ngForm" (ngSubmit)="onSubmit(formReference)" class="example-form">.
      - Avoid iteration methods like *ngFor; form fields will be generated based on a JSON structure without explicitly iterating over the elements.

      Form Control Elements:
      - Handle different element types based on the JSON 'type'.
      - Wrap each form control inside a mat-form-field class for Angular Material, except for labels.
      - Ensure that all mat-form-field elements contain a valid MatFormFieldControl (e.g., matInput, matSelect, etc.) to avoid the error "mat-form-field must contain a MatFormFieldControl."
      - If the JSON contains a separate label column, use a label outside mat-form-field.
      - Use appearance="outline" for mat-form-field.
      - Add spacing with Angular Material or custom CSS classes.
      - Apply properties from JSON such as placeholder, required, minLength, maxLength, and pattern etc.
      
       Data Binding and Model Handling:
        - Use [(ngModel)] for two-way binding, linking form controls to properties in the TypeScript component:
         Example: <input [(ngModel)]="formData.fieldName" name="fieldName" matInput placeholder="Placeholder text">.
        - Ensure each form control has a unique name attribute that matches the bound ngModel.

      Validations:
      - Create template references for each form control: #fieldReference="ngModel".
      - Show error messages inside <mat-error> with Angular Material's form validation:
       Example: <mat-error *ngIf="fieldReference.invalid && fieldReference.touched">Error message here</mat-error>.
      - Display errors when the field is invalid and touched or dirty, such as for required fields or invalid formats.
      - Use a condition to indicate when the field is required and not filled: Ex <span *ngIf="fieldReference.errors?.['required']">This field is required</span>.
      
    Icon Handling(If Applicable):
      - ***Use Angular Material icons by wrapping the icon value in <mat-icon>, applying matPrefix or matSuffix based on JSON configuration. Ensure icons have proper padding and alignment for a clean appearance alongside input fields.
         Ex: <mat-form-field appearance="outline"><mat-icon matPrefix style="padding-right: 8px; vertical-align: middle;">mail</mat-icon><input matInput placeholder="Username"></mat-form-field> or <mat-form-field appearance="outline"><input matInput placeholder="Username"><mat-icon matSuffix style="padding-left: 8px; vertical-align: middle;">mail</mat-icon></mat-form-field>
      - Apply appropriate padding and alignment to icons for a neat layout alongside the input field.


        Form Submission:
        - Enable the submission button only after valid inputs are provided in all fields; keep it disabled if the form is invalid. Upon valid form submission, log the form data to the console.       
       
        Important Points:
            - ***Avoid object possibly null errors by checking if object exists before accessing it.
            - Ensure that variable names in TypeScript are distinct from template reference variable names (#field). Avoid using the same names for both.
            - Group all ngModel variables under a single form object in TypeScript and ensure the form object name differs from the template reference variable.
            - ***If label or icon doesnt have any values apart from "" in JSON, please dont occupy space for them and dont use your own values.
            - Ensure that HTML template doesnt contain any parse errors.

       Styles:
       - ***If the buttonStretch key value is true, use <mat-raised-button> with width: '100%' for the button in Angular Material; if false, use the standard button style.
       - Apply a color to the button based on the JSON, using the button type (e.g., primary, secondary, etc.) to determine the appropriate color.

      `
           : selectedFormType === 'Reactive'
           ? `
      
          Form Tag Creation

   Create a form tag with a form group binding:
   - <form [formGroup]="reactiveForm" (ngSubmit)="onSubmit()" class="example-form">
   - Avoid iteration methods like *ngFor; form fields will be generated based on a JSON structure without explicitly iterating over the elements.

    Form Control Elements:
   - Handle different element types based on the JSON 'type'.
   - Wrap each form control inside a mat-form-field class for Angular Material, except for labels.
   - Ensure that all mat-form-field elements contain a valid MatFormFieldControl (e.g., matInput, matSelect, etc.) to avoid the error "mat-form-field must contain a MatFormFieldControl."
   - If the JSON contains a separate label column, use a label outside mat-form-field.
   - Use appearance="outline" for mat-form-field.
   - Add spacing with Angular Material or custom CSS classes.
   - Apply properties from JSON such as placeholder, required, minLength, maxLength, and pattern etc.

  Data Binding and Form Control Creation:
  - Use formControlName directive to bind form controls to the reactive form group:
  - In the component TypeScript file, create form controls using FormBuilder:

  Validations:
  - Add validators to form controls when creating the form group.
  - Show error messages inside <mat-error> with Angular Material's form validation:
  Ex:<mat-error *ngIf="reactiveForm.get('fieldName').invalid && reactiveForm.get('fieldName').touched">Error message here </mat-error> or  Ex:<mat-error *ngIf="registrationForm.get('occupation')?.hasError('required')">This field is required</mat-error>
  - Display errors when the field is invalid and touched or dirty, such as for required fields or invalid formats.
  - Use a condition to indicate when the field is required and not filled:
  - Use the conditional operator to handle possible null or undefined values.
  Ex:<span *ngIf="reactiveForm.get('fieldName')?.errors?.['required']">This field is required</span> or <mat-error *ngIf="registrationForm.get('occupation')?.hasError('required')">This field is required</mat-error>

     
  Icon Handling(If Applicable):
      - ***Use Angular Material icons by wrapping the icon value in <mat-icon>, applying matPrefix or matSuffix based on JSON configuration. Ensure icons have proper padding and alignment for a clean appearance alongside input fields.
         Ex: <mat-form-field appearance="outline"><mat-icon matPrefix style="padding-right: 8px; vertical-align: middle;">mail</mat-icon><input matInput placeholder="Username"></mat-form-field> or <mat-form-field appearance="outline"><input matInput placeholder="Username"><mat-icon matSuffix style="padding-left: 8px; vertical-align: middle;">mail</mat-icon></mat-form-field>
      - Apply appropriate padding and alignment to icons for a neat layout alongside the input field.

   Form Submission:
        - Enable the submission button only after valid inputs are provided in all fields; keep it disabled if the form is invalid. Upon valid form submission, log the form data to the console.       
       
        Important Points:
            - ***Avoid object possibly null errors by checking if object exists before accessing it.
            - Ensure that variable names in TypeScript are distinct from template reference variable names (#field). Avoid using the same names for both.
            - Group all ngModel variables under a single form object in TypeScript and ensure the form object name differs from the template reference variable.
            - ***If label or icon doesnt have any values apart from "" in JSON, please dont occupy space for them and dont use your own values.
            - Ensure that HTML template doesnt contain any parse errors.
            - Don't add get methods in the typescript file.
            - Ensure distinct variable names in TypeScript for form control names and form group variables.
            - ***To resolve the "Property has no initializer and is not definitely assigned in the constructor" error, add ! after the form property or initialize it in the constructor.
   Styles:
       - ***If the buttonStretch key value is true, use <mat-raised-button> with width: '100%' for the button in Angular Material; if false, use the standard button style.
       - Apply a color to the button based on the JSON, using the button type (e.g., primary, secondary, etc.) to determine the appropriate color.
     
          `
           : ''
       }`
      : ''
  }

4. Style File Requirements:
NO backticks should be present at starting or ending of file.
   - Minimal custom styles as framework classes handle most styling
   - Add any necessary responsive design adjustments
   - Handle any custom colors specified in JSON

Output Format:
## code-generator-output.component.html
[Template code here]

## code-generator-output.component.ts
[Component logic code here]

## code-generator-output.component.scss
[Styles here]

${
  this.withLines
    ? 'Include line breaks in the output.'
    : 'Provide code without line breaks.'
} 
***No explanations, backticks, or errors should be present in the output.
Strictly follow the JSON keys and values, dont include anything more apart from JSON.
Please follow my instructions from prompt and dont use JSON in .ts file.`,
            },
          ],
        },
      ],
    };

    console.log(body.contents[0].parts[0].text);
    return this.http
      .post(this.apiUrl, body, { params })
      .pipe(catchError(this.handleError));
  }

  private replaceAbbreviations(jsonData: string): string {
    let modifiedData = jsonData;
    Object.keys(nameMap).forEach((shortName) => {
      const fullName = nameMap[shortName];
      const regex = new RegExp(`\\b${shortName}\\b`, 'g');
      modifiedData = modifiedData.replace(regex, fullName);
    });
    return modifiedData;
  }

  private handleError(error: HttpErrorResponse) {
    console.error('An error occurred:', error);
    return throwError('Something bad happened; please try again later.');
  }
}

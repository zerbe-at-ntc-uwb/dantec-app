/* Generic editable field interface.
 *
 * Default props and field building are in ./dantec-field-defaults.ts
 *
 * The key and date fields are defined in other files.  The key field
 * is a specific Field<String> and the date field is a specific compound (multiple integers) field. */

import React, { useState } from 'react';
import { string_to_boolean } from './string-converter.ts';
import { ensureValiditionFunctions, validate, handleInvalidComments } from './validition-logic.ts';

/* Interface for streamlined Field creation making explicit connection between
 * the field type and component.*/
export const dantecFieldFactory = {
  "String": {component: DantecStringField},
  "Boolean" : {compnent: DantecBooleanField},
  "Number": {component: DantecNumberField},
  "Integer": {component: DantecIntegerField},
  "Float": {component: DantecFloatField}
}

const dantecFieldTypes = Object.keys(datecFieldsObj) as const;
export type DantecFieldType = typeof dantecFieldTypes[number];

export function isFieldType(a: unknown) : boolean { 
  // type guard
  return a in dantecFieldTypes;
} 

type FieldState<ValueType> = {
  value: ValueType,
  valid: boolean
}

/************** Main [generic] component ***********************/
function DantecField<ValueType>({dantecStringConverter,
                                 validationFunctions,
                                 ...props}) : React.JSX.Element {
  /* Preconfigures the input component to support protocol for converting and
   * validating the input value.  This over-writes the onBlur attribute.*/
  const [state, setState] = useState<FieldState<ValueType>>({
                              value: props.default_value,
                              valid: props.default_valid ? props.default_valid : false});

  const setValue = (value: ValueType) => setState({...state, value: value});

  const setValid = (valid: boolean) => setState({...state, valid: valid});

  /* This is a hook to allow customization by adding validation functions
  * to a field.*/
  let validationFunctions = ensure_validation_functions<ValueType>(props.validataionFunctions);

  // Capture
  props.onBlur = (): void => {
    try {
      let storedValue: ValueType = dantecStringConverter(e.target.value);
    } catch(error) {
      if (!prop.comments) { props.comments = {}; }
      props.comments.conversionError = "The entered value, " + e.target.value;
      props.comments.conversionError += ", could not be converted.";
      props.comments.conversionError += " Reverted to original field value.";
      setState({value: value, valid: false});
      return;
    }
    try {
      [valid, validitationObjects] = validate<ValueType>(e.target.value, validationFunctions);
      props.comments = handleInvalidComments(props.comments, valid, validitationObjects);
      setState({value: storedValue, valid: valid});
    } catch (error) {
      if (!prop.comments) { props.comments = {}; }
      props.comments.uncaughtError = "The entered value, " + e.target.value;
      props.comments.uncaughtError += ", caused an error and could not be processed.";
      props.comments.uncaughtError += " Reverted to original field value.";
      setState({value: value, valid: false});
    }

    return (
      <input {...props} />
    )
}

/************************** Conventient specifications of the component ************************************/
// Effectively decorate the generic Dantecfield above with the
// dantecStringConverter we want.
// Overwrites any existing dantecStringConverter.
const DantecStringField = (props: Object) => {
  props.dantecStringConverter = (x: string) => x;
  return (<DantecField<string> {...props} />)
}
const DantecBooleanField = (props: Object) => {
  props.dantecStringConverter = string_to_boolean;
  return (<DantecField<boolean> {...props} />)
}
const DantecNumberField = (props: Object) => {
  props.dantecStringConverter = Number;
  return (<DantecField<number> {...props} />)
}
const DantecIntegerField = (props: Object) => {
  props.dantecStringConverter = parseInt;
  return (<DantecField<number> {...props}/>)
}
const DantecFloatField = (props: Object) => {
  props.dantecStringConverter = parseFloat;
  return (<DantecField<number> {...props} />)
}

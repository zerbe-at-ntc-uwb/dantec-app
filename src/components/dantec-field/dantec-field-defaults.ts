import { is_string, is_number, is_boolean } from '../../utils/type-utils.ts'
import { TemplateData } from '../../objects/template-data/template-data.ts'

/* Define default props. */
export const default_string_props = {
  placeholder: "Insert a string."
};


export const default_boolean_props = {
  placeholder: "Insert either \"true\" or \"false\"."
};


export const default_integer_props = {
  placeholder: "Insert an integer."
};


export const default_float_props = {
  placeholder: "Insert a floating-point number."
};

/* Define default rest. */
export const default_string_rest = {
  dantecFieldType: "String"
};


export const default_boolean_rest = {
  dantecFieldType: "Boolean"
};


export const default_integer_rest = {
  dantecFieldType: "Integer"
};


export const default_float_rest = {
  dantecFieldType: "Float"
};


export function infer_dantec_field_defaults_using_type(val: string|number|boolean) {
  /* Basic inference of the field type from the input value that will be
   * displayed. */
  if (is_string(val)) {
    return {props: default_string_props, rest: default_string_rest};
  }
  if (Number.isInteger(val)) {
    return {props: default_integer_props, rest: default_integer_rest};
  }
  if (is_number(val)) {
    return {props: default_float_props, rest: default_float_rest};
  }
  if (is_boolean(val)) {
    return {props: default_boolean_props, rest: default_boolean_rest};
  }
  return undefined;
}


export function infer_templated_object_using_types(input: any) : Object {
  /* Recursively replace the "leaf" nodes with TemplateData nodes describing
   * properties of the "leaf". 
   *
   * Uses the "type" as defined in infer_dantec_field_defaults_using_type. */ 
  if (input === undefined || input instanceof TemplateData) {
    return undefined;
  }
  if (Array.isArray(input)) {
    return input.reduce((output, element) => {
      output.push(infer_templated_object_using_types(element));
      return output;
    }, []);
  } else if (typeof input === 'object') {
    return Object.keys(input).reduce((output, key) => {
      output[key] = infer_templated_object_using_types(input[key]);
      return output;
    }, {});
  }
  // Primitive --- return TemplateData node.
  return TemplateData.from(infer_dantec_field_defaults_using_type(input));
}

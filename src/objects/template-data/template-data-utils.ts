/* Tools for adding template data to an existing object as
 * well as reversing this process. */
import { LeafWithTemplateData } from './leaf-with-template-data.ts'


export function with_template_data(input: any, nestedTemplateData?: any): any {
  /* Merges a [potentially] nested object with a nested object containing
   * template data nodes.  The template data should be contained
   * at the same node of an object as the data to which the information will
   * be added.*/
  if (input === undefined || input == null) { return undefined; }
  if (Array.isArray(input)) {
    return _array_recurse_with_template_data(input, nestedTemplateData);
  } else if (input instanceof LeafWithTemplateData) { // Already has template data
    return input;
  } else if (typeof input === "object") {
    return _obj_recurse_with_template_data(input, nestedTemplateData);
  }
  // We are at a leaf node, which is what we want to replace with
  // a LeafWithTemplatedData node.
  if (typeof nestedTemplateData != 'object' || !("props" in nestedTemplateData)
      || !("rest" in nestedTemplateData)) {
    return new LeafWithTemplateData(input);
  } else {
    return new LeafWithTemplateData(input, nestedTemplateData.props, nestedTemplateData.rest);
  }
}

function _array_recurse_with_template_data(arr: any[], nestedTemplateData?: any) {
  /* Fork handling logic when the input object in with_template_data is an
   * array.*/
  const output = [];
  if (Array.isArray(nestedTemplateData)) {
    for (let i = 0; i < input.length; i++) {
      output.push(with_template_data(arr[i], nestedTemplateData[i]));
    }
  } else {
    if (nestedTemplateData != undefined) {
      console.log("Template data does not have the correct structure.  Using empty template.");
    }
    for (let i = 0; i < arr.length; i++) {
      output.push(with_template_data(arr[i], undefined));
    }
  }
  return output;
}

function _obj_recurse_with_template_data(obj: Object, nestedTemplateData?: any) {
  /* Fork handling logic when the input object in with_template_data is an
   * object.*/
  if (typeof nestedTemplateData === "object") {
    return Object.keys(obj).reduce((output: Object, key: string) => {
      output[key] = with_template_data(obj[key], nestedTemplateData[key]);
      return output;
    }, {});
  } else {
    if (nestedTemplateData != undefined) {
      console.log("Template data does not have the correct structure.  Using empty template.");
    }
    return Object.keys(obj).reduce((output: Object, key: string) => {
       output[key] = with_template_data(obj[key], undefined);
       return output;
    }, {});
  }
  return output;
}

export function extract_data(input: any) {
  /* Identifies LeafWithTemplateData nodes and an
   * object with the data attribute of LeafWithTemplateData
   * as the value of the such nodes instead. 
   * In other words, this returns the object without template
   * information.*/
  if (typeof input === undefined || input == null) { return undefined; }
  if (Array.isArray(input)) {
    return input.map((element) => extract_data(element)); // Recurse.
  } else if (input instanceof LeafWithTemplateData) {
    return input.data();
  } else if (typeof input === "object" && (![String, Number, Boolean].includes(input))) {
    return Object.keys(input).reduce((output, key) => {
      output[key] = extract_data(input[key]);
      return output;
    }, {}); // Recurse
  }
  // Node without template info anyway.
  return input;
}

export function extract_template(input:any) {
  /* Identifies LeafWithTemplateData nodes and returns
   * TemplateDataNode when LeafWithTemplateData objects are found.
   * In other words, this returns the template
   * information only.*/
  if (typeof input === undefined || input == null) { return undefined; }
  if (Array.isArray(input)) {
    return input.map((element) => extract_template(element)); // Recurse.
  } else if (input instanceof LeafWithTemplateData) {
    return input.templateData();
  } else if (typeof input === "object" && (![String, Number, Boolean].includes(input))) {
    return Object.keys(input).reduce((output, key) => {
      output[key] = extract_template(input[key]);
      return output;
    }, {}); // Recurse
  }
  // Node without template info anyway.
  return undefined;
}

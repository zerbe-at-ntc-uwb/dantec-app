import { TemplateData } from '../../../src/objects/template-data/template-data.ts'
import { default_string_props,
         default_boolean_props,
         default_integer_props,
         default_float_props,
         default_string_rest,
         default_boolean_rest,
         default_integer_rest,
         default_float_rest,
         infer_templated_object_using_types } from '../../../src/components/dantec-field/dantec-field-defaults.ts'

describe('infer_templated_object_using_types tests', () => {
  
  describe('Using with a single leaf node returns correct TemplateData', () => {
    const test_values: (string|number|boolean)[] = [1,
                                                    "string",
                                                    3.14,
                                                    false];
    const exp_output: TemplateData[] = [new TemplateData(default_integer_props, default_integer_rest),
                                        new TemplateData(default_string_props, default_string_rest),
                                        new TemplateData(default_float_props, default_float_rest),
                                        new TemplateData(default_boolean_props, default_boolean_rest)];
    for (let i = 0; i < test_values.length; i++) {
      const msg : string = "with value: " + String(test_values[i]);
      test(msg, () => {
        const test_output = infer_templated_object_using_types(test_values[i]);
        expect(test_output).toBeInstanceOf(TemplateData);
        expect(JSON.stringify(test_output)).toBe(JSON.stringify(exp_output[i]));
      });
    }
  });

  describe('Elements of array of primitives are replaced by array of TemplateData nodes', () => {
    const test_arr: (string|number|boolean)[] = [1,
                                                 "string",
                                                 3.14,
                                                 false];
    const exp_output: TemplateData[] = [new TemplateData(default_integer_props, default_integer_rest),
                                        new TemplateData(default_string_props, default_string_rest),
                                        new TemplateData(default_float_props, default_float_rest),
                                        new TemplateData(default_boolean_props, default_boolean_rest)];
    const test_output = infer_templated_object_using_types(test_arr);
    test("Output has correct number of elements", () => {
      expect(test_output.length).toBe(test_arr.length);
    });
    test("Output nodes are Template data nodes with correct data", () => {
      for (let i = 0; i < test_arr.length; i++) {
        expect(test_output[i]).toBeInstanceOf(TemplateData);
        expect(JSON.stringify(test_output[i])).toBe(JSON.stringify(exp_output[i]));
      }
    });
  });

  describe('Values of object with only primitive values are replaced by analogous object with TemplateData nodes', () => {
    const test_obj: object = {int: 1,
                              str: "string",
                              real: 3.14,
                              bool: false};
    const exp_output  = {int: new TemplateData(default_integer_props, default_integer_rest),
                         str: new TemplateData(default_string_props, default_string_rest),
                         real: new TemplateData(default_float_props, default_float_rest),
                         bool: new TemplateData(default_boolean_props, default_boolean_rest)};
    const test_output = infer_templated_object_using_types(test_obj);
    test("Output has same keys as input", () => {
      for (const key of Object.keys(test_output)) {
        expect(Object.keys(test_obj).includes(key)).toBe(true);
      }
      for (const key of Object.keys(test_obj)) {
        expect(Object.keys(test_output).includes(key)).toBe(true);
      }
    });
    test("Output nodes are Template data nodes", () => {
      for (const [key, val] of Object.entries(test_obj)) {
        expect(test_output[key]).toBeInstanceOf(TemplateData);
        expect(JSON.stringify(test_output[key])).toBe(JSON.stringify(exp_output[key]));
      }
    });
  });

  test('Leaf nodes of a complex nested object are replaced by TemplateData nodes', () => {
    const test_obj = {key: [{key1: 1, key2: false}, {key1: 0, key2: "string"}],
                      attrname: {nested: {deeply: {val: 3.14}}}};
    const exp_obj = {key: [{key1: new TemplateData(default_integer_props, default_integer_rest),
                            key2: new TemplateData(default_boolean_props, default_boolean_rest)},
                           {key1: new TemplateData(default_integer_props, default_integer_rest),
                            key2: new TemplateData(default_string_props, default_string_rest)}],
                      attrname: {nested: {deeply: {val: new TemplateData(default_float_props, default_float_rest)}}}};
    const exp_obj_str = JSON.stringify(exp_obj);
    expect(JSON.stringify(infer_templated_object_using_types(test_obj))).toBe(exp_obj_str);
  });
});

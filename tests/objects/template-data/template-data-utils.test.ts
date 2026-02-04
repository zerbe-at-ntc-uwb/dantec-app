import { LeafWithTemplateData } from '../../../src/objects/template-data/leaf-with-template-data.ts'
import { TemplateData } from '../../../src/objects/template-data/template-data.ts'
import { with_template_data, extract_data, extract_template } from '../../../src/objects/template-data/template-data-utils.ts'


describe('with_template_data tests', () => {
  
  describe('Using with a single leaf node returns a LeafWithTemplateData with correct data', () => {
    const test_values: (string|number|boolean)[] = [1,
                                                    "string",
                                                    3.14,
                                                    false];
    const test_props = [{"key1": 0, "key2": true}, {"a": "b"}, {"attrname": "attrval", "word": 2}, {}];
    const test_rest = [{"name": "rest", "height": 2}, {"b": "a"}, {"attrname": "emanrtta", "word": 3}, {"word": "oi"}];
    for (let i = 0; i < test_values.length; i++) {
      let msg : string = "with value: " + String(test_values[i]);
      msg += ' and props: ' + JSON.stringify(test_props[i]);
      msg += " and rest: " + JSON.stringify(test_rest[i]);
      test(msg, () => {
        const test_output = with_template_data(test_values[i], {props: test_props[i],
                                                              rest: test_rest[i]});
        expect(test_output).toBeInstanceOf(LeafWithTemplateData);
        expect(test_output.data()).toBe(test_values[i]);
        expect(test_output.props).toEqual(test_props[i]);
        expect(test_output.rest).toEqual(test_rest[i]);
      });
    }
  });

  describe('Not passing an object with props and rest returns a default LeafWithTemplateData', () => {
    const test_values: (string|number|boolean)[] = [1,
                                                    "string",
                                                    3.14,
                                                    false];
    const test_objs = [{props: {"key1": 0, "key2": true}}, {key: {"a": "b"}}, {rest: {"attrname": "attrval", "word": 2}}, undefined];
    for (let i = 0; i < test_values.length; i++) {
      let msg : string = "with value: " + String(test_values[i]);
      msg += ' and test_obj: ' + JSON.stringify(test_objs[i]);
      test(msg, () => {
        const test_output = with_template_data(test_values[i], test_objs[i]);
        expect(test_output).toBeInstanceOf(LeafWithTemplateData);
        expect(JSON.stringify(test_output)).toBe(JSON.stringify(new LeafWithTemplateData(test_values[i])));
      });
    }
  });

  describe('Elements of array of primitives are replaced by array of LeafWithTemplateData nodes', () => {
    const test_arr: (string|number|boolean)[] = [1,
                                                 "string",
                                                 3.14,
                                                 false];
    const test_output = with_template_data(test_arr);
    test("Output has correct number of elements", () => {
      expect(test_output.length).toBe(test_arr.length);
    });
    test("Output nodes are LeafWithTemplate data nodes with correct data", () => {
      for (let i = 0; i < test_arr.length; i++) {
        expect(test_output[i]).toBeInstanceOf(LeafWithTemplateData);
        expect(test_output[i].data()).toBe(test_arr[i]);
      }
    });
  });

  describe('Values of object with only primitive values are replaced by analogous object with LeafWithTemplateData nodes', () => {
    const test_obj: object = {int: 1,
                              str: "string",
                              real: 3.14,
                              bool: false};
    const test_output = with_template_data(test_obj);
    test("Output has same keys as input", () => {
      for (const key of Object.keys(test_output)) {
        expect(Object.keys(test_obj).includes(key)).toBe(true);
      }
      for (const key of Object.keys(test_obj)) {
        expect(Object.keys(test_output).includes(key)).toBe(true);
      }
    });
    test("Output nodes are LeafWithTemplate data nodes with correct data", () => {
      for (const [key, val] of Object.entries(test_obj)) {
        expect(test_output[key]).toBeInstanceOf(LeafWithTemplateData);
        expect(test_output[key].data()).toBe(test_obj[key]);
      }
    });
  });

  test('Leaf nodes of a complex nested object are replaced by LeafWithTemplateData nodes', () => {
    const test_obj = {key: [{key1: 1, key2: false}, {key1: 0, key2: "string"}],
                      attrname: {nested: {deeply: {val: 3.14}}}};
    const exp_obj = {key: [{key1: new LeafWithTemplateData(1),
                            key2: new LeafWithTemplateData(false)},
                           {key1: new LeafWithTemplateData(0),
                            key2: new LeafWithTemplateData("string")}],
                      attrname: {nested: {deeply: {val: new LeafWithTemplateData(3.14)}}}};
    const exp_obj_str = JSON.stringify(exp_obj);
    expect(JSON.stringify(with_template_data(test_obj))).toBe(exp_obj_str);
  });
});

describe('extract_data test', () => {
  const test_obj = {key: [{key1: new LeafWithTemplateData(1),
                           key2: new LeafWithTemplateData(false)},
                          {key1: new LeafWithTemplateData(0),
                           key2: new LeafWithTemplateData("string")}],
                    attrname: {nested: {deeply: {val: new LeafWithTemplateData(3.14)}}}};
  const exp_obj = {key: [{key1: 1, key2: false}, {key1: 0, key2: "string"}],
                    attrname: {nested: {deeply: {val: 3.14}}}};
  const exp_obj_str = JSON.stringify(exp_obj);
  expect(JSON.stringify(extract_data(test_obj))).toBe(exp_obj_str);
});

describe('extract_template test', () => {
  const test_props = [{"key1": 0, "key2": true}, {"a": "b"}, {"attrname": "attrval", "word": 2}, {}];
  const test_rest = [{"name": "rest", "height": 2}, {"b": "a"}, {"attrname": "emanrtta", "word": 3}, {"word": "oi"}];
  const test_obj = {key: [{key1: new LeafWithTemplateData(1, test_props[0], test_rest[0]),
                           key2: new LeafWithTemplateData(false, test_props[1], test_rest[1])},
                          {key1: new LeafWithTemplateData(0, test_props[2], test_rest[2]),
                           key2: new LeafWithTemplateData("string", test_props[3], test_rest[3])}],
                    attrname: {nested: {deeply: {val: new LeafWithTemplateData(3.14, test_props[0], test_rest[3])}}}};
  const exp_obj = {key: [{key1: new TemplateData(test_props[0], test_rest[0]),
                           key2: new TemplateData(test_props[1], test_rest[1])},
                          {key1: new TemplateData(test_props[2], test_rest[2]),
                           key2: new TemplateData(test_props[3], test_rest[3])}],
                    attrname: {nested: {deeply: {val: new TemplateData(test_props[0], test_rest[3])}}}};
  const exp_obj_str = JSON.stringify(exp_obj);
  expect(JSON.stringify(extract_template(test_obj))).toBe(exp_obj_str);
});

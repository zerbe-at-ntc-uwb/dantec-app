import { LeafWithTemplateData } from '../../../src/objects/template-data/leaf-with-template-data.ts'
import { TemplateData } from '../../../src/objects/template-data/template-data.ts'
import { is_string } from '../../../src/utils/type-utils.ts'

describe('LeafWithTemplateData initialization tests', () => {
  
  describe('LeafWithTemplateData simple value initialization', () => {
    const simple_values: (string|number|boolean)[] = [1,
                                                      "string",
                                                      3.14,
                                                      false];
    for (const val of simple_values) {
      const test_data = new LeafWithTemplateData(val);
      test("With value = " + String(val), () => {
        expect(test_data.props !== undefined).toBe(true);
        expect(test_data.rest !== undefined).toBe(true);
        expect(test_data._data).toBe(val);
      });
    }
  });

  describe('LeafWithTemplateData bad initialization throws', () => {
    const test_data = [[], {}, () => {}, null]

    function bad_init(data) {  // Need for expect().toThrow
      function decorated_init() {
        return new LeafWithTemplateData(data);
      }
      return decorated_init;
    }

    for (let i = 0; i < test_data.length; i++) {
      const msg: string = 'with data: ' + JSON.stringify(test_data[i]);
      test(msg, () => {
        expect(bad_init(test_data[i])).toThrow(Error);
      });
    }
  });
});

describe('LeafWithTemplateData setter/getter tests', () => {
  describe('data() returns data value that was previously stored', () => {
    const values: (string|number|boolean)[] = [1,
                                               "string",
                                               3.14,
                                               false];
    for (const value of values) {
      test("with value: " + String(value), () => {
        const test_data = new LeafWithTemplateData(value);
        expect(test_data.data()).toBe(value)
      });
    }
  });

  describe('data(val) sets and returns data value and can be subsequently retrieved', () => {
    const values: (string|number|boolean)[] = [1,
                                               "string",
                                               3.14,
                                               false];
    const test_data = new LeafWithTemplateData("no");
    for (const value of values) {
      test("with value: " + String(value), () => {
        const return_val = test_data.data(value);
        expect(test_data._data).toBe(value);
        expect(return_val).toBe(value);
        expect(test_data.data()).toBe(value)
      });
    }
  });

  describe('deleteData sets _data to undefined', () => {
    const values: (string|number|boolean)[] = [1,
                                               "string",
                                               3.14,
                                               false];
    for (const value of values) {
      test("with value: " + String(value), () => {
        const test_data = new LeafWithTemplateData(value);
        test_data.deleteData();
        expect(test_data.data()).toBe(undefined)
      });
    }
  });

  describe('templateData() returns a TemplateData object', () => {
    const values: (string|number|boolean)[] = [1,
                                               "string",
                                               3.14,
                                               false];
    for (const value of values) {
      test("with value: " + String(value), () => {
        const test_data = new LeafWithTemplateData(value);
        expect(test_data.templateData()).toBeInstanceOf(TemplateData)
      });
    }
  });

  describe('props and rest are passed to TemplateData', () => {
    const values: (string|number|boolean)[] = [1,
                                               "string",
                                               3.14,
                                               false];
    const test_props = [{"key1": 0, "key2": true}, {"a": "b"}, {"attrname": "attrval", "word": 2}, {}];
    const test_rest = [{"name": "rest", "height": 2}, {"b": "a"}, {"attrname": "emanrtta", "word": 3}, {"word": "oi"}];
    for (let i = 0; i < values.length; i++) {
      let msg : string = "with value: " + String(values[i]);
      msg += ' and props: ' + JSON.stringify(test_props[i]);
      msg += " and rest: " + JSON.stringify(test_rest[i]);
      test(msg, () => {
        const test_data = new LeafWithTemplateData(values[i], test_props[i], test_rest[i]);
        const test_template_d = test_data.templateData();
        expect(test_template_d.props).not.toBe(test_props[i]);
        expect(test_template_d.props).toEqual(test_props[i]);
        expect(test_template_d.rest).not.toBe(test_rest[i]);
        expect(test_template_d.rest).toEqual(test_rest[i]);
      });
    }
  });

});


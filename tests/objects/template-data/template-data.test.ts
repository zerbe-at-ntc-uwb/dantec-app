import { TemplateData } from '../../../src/objects/template-data/template-data.ts'
import { is_string } from '../../../src/utils/type-utils.ts'

describe('TemplateData initialization tests', () => {
  
  test('TemplateData default initialization', () => {
    const test_data = new TemplateData();
    expect(test_data.props !== undefined).toBe(true);
    expect(test_data.rest !== undefined).toBe(true);
  });
  
  describe('TemplateData initialization', () => {
    const test_props = [{"key1": 0, "key2": true}, {"a": "b"}, {"attrname": "attrval", "word": 2}];
    const test_rest = [{"name": "rest", "height": 2}, {"b": "a"}, {"attrname": "emanrtta", "word": 3}];
    for (let i = 0; i < test_props.length; i++) {
      const test_data: TemplateData = new TemplateData(test_props[i], test_rest[i]);
      let msg: string = 'with props: ' + JSON.stringify(test_props[i]);
      msg += " and rest: " + JSON.stringify(test_rest[i]);
      test(msg, () => {
        expect(test_data.props).not.toBe(test_props[i]);
        expect(test_data.props).toEqual(test_props[i]);
        expect(test_data.rest).not.toBe(test_rest[i]);
        expect(test_data.rest).toEqual(test_rest[i]);
      });
    }
  });
  
  describe('TemplateData incorrect initialization throws', () => {
    const test_props = [{"key1": 0, "key2": true}, "a", 2];
    const test_rest = [[], {"b": "a"}, {"attrname": "emanrtta", "word": 3}];
    
    function bad_init(props, rest) {  // Need for expect().toThrow
      function decorated_init() {
        return new TemplateData(props, rest);
      }
      return decorated_init;
    }

    for (let i = 0; i < test_props.length; i++) {
      let msg: string = 'with props: ' + JSON.stringify(test_props[i]);
      msg += " and rest: " + JSON.stringify(test_rest[i]);
      test(msg, () => {
        expect(bad_init(test_props[i], test_rest[i])).toThrow(Error);
      });
      msg = 'with props: ' + JSON.stringify(test_rest[i]);
      msg += " and rest: " + JSON.stringify(test_props[i]);
      test(msg, () => {
        expect(bad_init(test_rest[i], test_props[i])).toThrow(Error);
      });
    }
  });
  
  test('TemplateData from initialization without arguments', () => {
    const test_data = TemplateData.from();
    expect(test_data.props).not.toBe(undefined);
    expect(test_data.rest).not.toBe(undefined);
  });
  
  describe('TemplateData from initialization with arguments', () => {
    const test_props = [{"key1": 0, "key2": true}, {"a": "b"}, {"attrname": "attrval", "word": 2}];
    const test_rest = [{"name": "rest", "height": 2}, {"b": "a"}, {"attrname": "emanrtta", "word": 3}];
    for (let i = 0; i < test_props.length; i++) {
      const test_data = TemplateData.from({props: test_props[i], rest: test_rest[i]});
      let msg: string = 'with props: ' + JSON.stringify(test_props[i]);
      msg += " and rest: " + JSON.stringify(test_rest[i]);
      test(msg, () => {
        expect(test_data.props).not.toBe(test_props[i]);
        expect(test_data.props).toEqual(test_props[i]);
        expect(test_data.rest).not.toBe(test_rest[i]);
        expect(test_data.rest).toEqual(test_rest[i]);
      });
    }
  });
  
  describe('TemplateData from initialization with props only', () => {
    const test_props = [{"key1": 0, "key2": true}, {"a": "b"}, {"attrname": "attrval", "word": 2}];
    for (let i = 0; i < test_props.length; i++) {
      const test_data = TemplateData.from({props: test_props[i]});
      const msg: string = 'with props: ' + JSON.stringify(test_props[i]);
      test(msg, () => {
        expect(test_data.props).not.toBe(test_props[i]);
        expect(test_data.props).toEqual(test_props[i]);
        expect(test_data.rest).not.toBe(undefined);
      });
    }
  });
  
  describe('TemplateData from initialization with rest only', () => {
    const test_rest = [{"name": "rest", "height": 2}, {"b": "a"}, {"attrname": "emanrtta", "word": 3}];
    for (let i = 0; i < test_rest.length; i++) {
      const test_data = TemplateData.from({rest: test_rest[i]});
      const msg: string = 'with props: ' + JSON.stringify(test_rest[i]);
      test(msg, () => {
        expect(test_data.props).not.toBe(undefined);
        expect(test_data.rest).not.toBe(test_rest[i]);
        expect(test_data.rest).toEqual(test_rest[i]);
      });
    }
  });
});

describe('TemplateData persistance tools tests', () => {

  test('Simplify returns object with props and rest', () => {
    const test_data = TemplateData.from();
    const simplified_data = test_data.simplify();
    expect("props" in simplified_data).toBe(true);
    expect("rest" in simplified_data).toBe(true);
  });

  test('Save returns a string', () => {
    const test_data = TemplateData.from();
    const should_be_string = test_data.save();
    expect(is_string(test_data.save())).toBe(true);
  });

});

import { GridLocation, add, subtract } from '../../src/objects/grid-location.ts'

describe('Testing GridLocation class', () => {

  describe('Basic initialization works', () => {
    const test_pairs = [[0, 0], [-1, 1], [1, 1], [1, 2], [2, -6]];
    for (const pair of test_pairs) {
      const test_loc = new GridLocation(...pair);
      test('with input ' + pair.join(", "), () => {
        expect(test_loc.x).toEqual(pair[0]);
        expect(test_loc.y).toEqual(pair[1]);
      });
    }
  });
  
  describe('Bad arguments to constructor throw', () => {
    const test_pairs = [[[], 0], [-1, {}], ["a", 1], [undefined, 0], [2.1234, -6]];
  
    function bad_initialization(bad_pair: [any, any]) {
      // expect().toThrow takes a function, so this provides that resource.
      function decorated_init() {
        return new GridLocation(...bad_pair);
      }
  
      return decorated_init;
    }
  
    for (const pair of test_pairs) {
      test('with input ' + pair.join(", "), () => {
        expect(bad_initialization(...pair)).toThrow(Error);
      });
    }
  });
  
  describe('recip method gives the additive reciprocal', () => {
    const test_pairs = [[0, 0], [-1, 1], [1, 1], [1, 2], [2, -6]];
    const exp_pairs = [[-0, -0], [1, -1], [-1, -1], [-1, -2], [-2, 6]];
    for (let i = 0; i < test_pairs.length; i++) {
      const test_loc: GridLocation = new GridLocation(...(test_pairs[i])).recip();
      test('with input ' + test_pairs[i].join(", "), () => {
        expect(test_loc.x).toEqual(exp_pairs[i][0]);
        expect(test_loc.y).toEqual(exp_pairs[i][1]);
      });
    }
  });
});

describe('Add function tests ', () => {
  describe('Adding locations works', () => {
    const test_pairs_1 = [[0, 0], [-1, 1], [1, 1], [1, 2], [2, -6]];
    const test_pairs_2 = [[1, 2], [1, 2], [-1, -1], [-4, 6], [0, 1]];
    const exp_pairs = [[1, 2], [0, 3], [0, 0], [-3, 8], [2, -5]];
    for (let i = 0; i < test_pairs_1.length; i++) {
      const test_loc_1: GridLocation = new GridLocation(...test_pairs_1[i]);
      const test_loc_2: GridLocation = new GridLocation(...test_pairs_2[i]);
      const exp_loc_str: string = JSON.stringify(new GridLocation(...(exp_pairs[i])));
      let msg : string = 'with input ' + test_pairs_1[i].join(", ");
      msg += ' and ' + test_pairs_2[i].join(", ");
      test(msg, () => {
        expect(JSON.stringify(add(test_loc_1, test_loc_2))).toBe(exp_loc_str);
        expect(JSON.stringify(add(test_loc_2, test_loc_1))).toBe(exp_loc_str);
      });
    }
  });
  
  describe('Trying to add non-locations throw', () => {
    const test_1 = [new GridLocation(0, 0), [-1, 1], "a", undefined, null];
    const test_2 = [[1,2], new GridLocation(-1, -1), "b", new GridLocation(-4, 6), new GridLocation(0, 0)];

    function bad_add(loc_1, loc_2) {
      // expect().toThrow takes a function, so this provides that resource.
      function decorated_add() {
        return add(loc_1, loc_2);
      }

      return decorated_add;
    }
    
    for (let i = 0; i < test_1.length; i++) {
      let msg : string = 'with input ' + String(test_1[i]);
      msg += ' and ' + String(test_2[i]);
      test(msg, () => {
        expect(bad_add(test_1[i], test_2[i])).toThrow(Error);
        expect(bad_add(test_2[i], test_1[i])).toThrow(Error);
      });
    }
  });
});

describe('Subtract function tests ', () => {
  describe('Subtracting locations works', () => {
    const test_pairs_1 = [[0, 0], [-1, 1], [1, 1], [1, 2], [2, -6]];
    const test_pairs_2 = [[1, 2], [1, 2], [-1, -1], [-4, 6], [0, 1]];
    const exp_pairs = [[-1, -2], [-2, -1], [2, 2], [5, -4], [2, -7]];

    for (let i = 0; i < test_pairs_1.length; i++) {
      const test_loc_1 = new GridLocation(...(test_pairs_1[i]));
      const test_loc_2 = new GridLocation(...(test_pairs_2[i]));
      const exp_loc_str: string = JSON.stringify(new GridLocation(...(exp_pairs[i])));
      let msg : string = 'with input ' + test_pairs_1[i].join(", ");
      msg += ' and ' + test_pairs_2[i].join(", ");
      test(msg, () => {
        expect(JSON.stringify(subtract(test_loc_1, test_loc_2))).toBe(exp_loc_str);
        expect(JSON.stringify(subtract(test_loc_2, test_loc_1).recip())).toBe(exp_loc_str);
      });
    }
  });

  describe('Trying to subtract non-locations throw', () => {
    const test_1 = [new GridLocation(0, 0), [-1, 1], "a", undefined, null];
    const test_2 = [[1,2], new GridLocation(-1, -1), "b", new GridLocation(-4, 6), new GridLocation(0, 1)];

    function bad_subtract(loc_1, loc_2) {
      // expect().toThrow takes a function, so this provides that resource.
      function decorated_subtract() {
        return subtract(loc_1, loc_2);
      }

      return decorated_subtract;
    }

    for (let i = 0; i < test_1.length; i++) {
      let msg : string = 'with input ' + String(test_1[i]);
      msg += ' and ' + String(test_2[i]);
      test(msg, () => {
        expect(bad_subtract(test_1[i], test_2[i])).toThrow(Error);
        expect(bad_subtract(test_2[i], test_1[i])).toThrow(Error);
      });
    }
  });
});

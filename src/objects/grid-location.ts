/****************** Main type definition **********************************/
export class GridLocation {
  public x: number;
  public y: number;
  
  constructor(x_in: number, y_in: number) {
    if (typeof x_in === undefined || x_in == null || !(Number.isInteger(x_in))) {
      throw Error("Grid location must have an integer for x."); 
    } 
    if (typeof y_in === undefined || y_in == null || !(Number.isInteger(y_in))) {
      throw Error("Grid location must have an integer for y."); 
    } 
    this.x = x_in;
    this.y = y_in;
  }

  recip = () : GridLocation => {
    // Generate the reciprical grid location.
    return new GridLocation(-this.x, -this.y);
  }
}

/**************** Helper functions ***********************************/

export function add(a: GridLocation, b: GridLocation) : GridLocation {
  // Simple vector addition
  return new GridLocation((a.x + b.x), (a.y + b.y));
}

export function subtract(a: GridLocation, b: GridLocation) : GridLocation {
  // Simple vector substraction.
  return add(a, b.recip());
}

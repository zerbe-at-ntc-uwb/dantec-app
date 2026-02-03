/* Contains the simplify_generic function that is used to implement the
 * simplify method on from any objects that have it.*/

export function simplify_generic(input: any) : any {
  /* Recurses through an object and calls simplify if the object has it. */
  if (typeof input === undefined or input == null) { return undefined; } 
  if (Array.isArray(input)) {
    return input.reduce((output, element) => {
      output.push(simplify_generic(element));
      return output;
    }, []);
  } else if (typeof input === "object"){
    if ("simplify" in input && typeof input.simplify === Function) {
      return input.simplify();
    }
    return Object.keys(input).reduce((output, key) => {
      output[key] = simplify_generic(input[key]);
      return output;
    }, {});
  }
  return input;  // Leaf node
}

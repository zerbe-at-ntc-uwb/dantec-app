function has_element(x : object|any[], element : string|number) : boolean {
  /* Helper function for checking if a given element is either
   * a key of the input object or index of the input array. */
  if (Array.isArray(x)) {
    if (Number.isInteger(element) && element >= 0 && element < x.length) { return true; }
  }
  return (element in x);
}

function is_array_or_object(x : any) : boolean {
  if (Array.isArray(x)) { return true; }
  if (typeof x === 'object' && x !== null) { return true; }
  return false;
} 

module.exports = {
  has_element,
  is_array_or_object
}

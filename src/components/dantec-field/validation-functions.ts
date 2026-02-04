/* A collection of function that can be integrated into our validation
 * protocol.*/

/* Object for the interface providing reflection for the functions.*/
export const providedValidationFunctions = {
  cannotBeEmpty: cannotBeEmpty
}

/************* Validation Functions Type II *************************************/
/* Type II is implemented in validation-logic.ts and consists of the
 * following signature: (str_in: string) => [boolean, Object] */ 

export function cannotBeEmpty(str_in: string) : [boolean, object] {
  /* Checks if str_in is the empty string.
   * If so, return false and an object with a comment.
   * Else, true and an empty object. */
  if (str_in == "") {
    const msg: string = "Key cannot be the empty string";
    return [false, {comment: msg}];
  }
  return [true, {}];
}

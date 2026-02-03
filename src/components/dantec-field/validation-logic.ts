/* Separates the functionality carrying out validity checks.
 * Validation functions may be attached to fields and will be run
 * "onBlur" or when the focus leaves the field.
 */

/* Enforce a structure for validity functions. */

function isValidationFunctionType1<T>(a: (param: T) => boolean) : boolean {
  /* If the input is not of the given type, it throws an error.
   * Otherwise, just return true.
   * 
   * This type of validitation function just returns a true (if the check passed)
   * or false (if the check failed). */
  return true;
}

function isValidationFunctionType2<T>(a: (param: T) => [boolean, Object]) : boolean {
  /* If the input is not of the given type, it throw an error.
   * Otherwise, just return true.
   *
   * This type of validitation function returns an array with two values.
   * The first value in the returned array is the validitation state
   * analogous to the return value of type 1.
   * The second value in the array is an Object with whatever information
   * the function writer wants.  For instance, if the object has 
   * the comments attribute, we later process this and add it as text
   * before the field. */
  return true;
}

export function ensureValidationFunctions<T>(validationFunctions: unknown) : Function[] {
  /* Makes sure the validation function has a supported signature
   * If a function does not have the correct signature, 
   * a message is logged to the console and the function is not included.*/
  let output: ((param: T) => (boolean|[boolean, Object]))[] = [];
  if (typeof validationFunctions === undefined || validationFunctions == null ||
      !Array.isArray(validationFunctions)) {
    return output;
  }
  for (let func of validationFunctions) {
    try {
      isValidationFunctionType1<T>(func);
      output.push(func);
    } catch (error) {
      try {
        isValidationFunctionType2<T>(func);
        output.push(func);
      catch (error) {
        console.log("Validation function Type error. Ignoring.");
      }
    }
  }
  return output;
}

export function validate<T>(value: T, validationFunctions: ((param: T) => boolean|[boolean|Object])[]) : [boolean, [Object]] {
  /* Applies a list of validation functions against a specific value. 
   * The returned Object must have the boolean attribute value.*/
  if (typeof value === undefined || value == null) {
    return [false, [{comment: "Value is not specified."}]];
  }
  let returnValidity: boolean = true;
  let returnObjects = [];
  for (let func of validationFunctions) {
    const returnValue: boolean|([boolean, Object]) = func(value);
    // Handle return value(s).
    if (Array.isArray(returnValue)) {
      returnValidity = returnValidity & returnValue[0];
      returnObjects.push(returnValue[1]);
    } else {
      returnValidity = returnValidity & returnValue;
    }
  }
  return [returnValidity, returnObjects];
}

export function handleInvalidComments(commentsObj: Object, valid: boolean, validationObjs : [Object]) : Object {
  /* Based on whether valid is true or false, either deletes the invalid field of the comments object or
   * adds accumulates the optional comment fields of the ValidationObjects and assigns this to the invalid field
   * of the comments object. */
  if (valid) {
    delete commentsObj["invalid"];
    return commentsObj;
  }
  // Valid is falsy -> Combine any existing comments from the Objects returned from the validation functions.
  let allComments: string = validationObjs.reduce((comments, validationObj) => {
      if ("comment" in validationObj) { comments.push(validationObj.comment); }
  }, []).join("\n");
  if (allComments != "") {
    commentsObj.invalid = allComments;
  }
  return commentsObj;
}

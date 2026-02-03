/* Key fields to be used to specify the [string] names of object attributes.
 */

import React, { useState } from 'react';
import { DantecStringField } from './dantec-field.tsx';
import { cannotBeEmpty } from './validation-functions.tsx';

/******************* Custom validition functions **************************/
function noUnallowedCharacters(str_in: string) : [boolean, Object] {
  /* Checks for unallowed characters in the key. 
   * If present, returns false and an object with a comment.
   * Else, true and an empty object.*/
  if (key.match(/^[-_.:\ \d\w]/)) {
    let msg: string = "Keys must be constructed from letters, numbers, ";
    msg += "spaces, and/or the special characters -, _, ., and/or :.";
    msg += "  Your key was found to have additional, unallowed characters.";
    return [false, {comment: msg}];
  }
  return [true, {}];
}

export keyValidationFunctions() : ((str_in: string) => [boolean, Object])[] {
  // Resource function delivering what functions are necessary to validate a
  // Dantec key.
  // Can be used with validate defined in validation-logic.ts.
  return [noUnallowedCharacters, cannotBeEmpty];
}

/************** Main component ***********************/
function DantecKeyField(props) : React.JSX.Element {
  /* Decorates the DantecStringField with some custom validationFunctions.
   */

  if (typeof props.validationFunctions === undefined || props.validationFunctions = null || 
      !Array.isArray(props.validationFunctions)) {
    props.validationFunctions = [];
  }
  props.validationFunctions.cat(keyValidationFunctions);

  return ( <DantecStringField {...props} /> )
}

import { is_string } from '../../utils/type-utils.ts'

export class TemplateData {
  /* Class to store props (for visualization) and other
   * programmatic-relevant metadata (rest) for data nodes. */

  constructor(props: object = {}, rest: object = {}) {
    if (typeof props !== "object" || typeof rest !== "object" ||
        Array.isArray(props) || Array.isArray(rest)) {
      throw Error("TemplateData requires object arguments during initialization.");
    }
    this.props = JSON.parse(JSON.stringify(props));  // Deep clone
    this.rest = JSON.parse(JSON.stringify(rest));  // Deep clone
  }

  static from(input?: object|string) {
    /* Initialization from an object or string. */
    if (is_string(input)) {
      input = JSON.parse(input);
    }
    return new TemplateData(input?.props, input?.rest);
  }

  simplify = () : object => {
    /* Returns a simplified version of the object suitable for persisting. */
    return {props: this.props, rest: this.rest};
  }

  save = () : string => {
    /* Returns a string from the simplified object. */
    return JSON.stringify(this.simplify());
  }

}

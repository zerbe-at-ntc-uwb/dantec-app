/* Provides the LeafWithTemplateData class.  This class
 * is intended to be used with Object "leaf" nodes --- i.e.
 * the portion of the object that stores the primitive value.
 * Such leaf nodes will be replaced by a LeafNodeWithTemplateData
 * that stores the value of the node in the _data attribute and
 * the "template-data" alongside it.
 *
 * Utilities to build objects with these nodes and partion objects
 * that have been so created are in ./template-data-utils.ts.
 * Tools and configurations to build
 * default Template data are provided in
 * src/components/dantec-field/dantec-field.tsx.*/
import { is_string, is_number, is_boolean, is_undefined } from '../../utils/type-utils.ts'
import { TemplateData } from './template-data.ts'
 
/****************** Main class *****************************/
export class LeafWithTemplateData extends TemplateData {
  /* Stores leaf data with template data information
   * by moving the leaf data into the data attribute.*/
  public _data: string|number|boolean;

  constructor(data_in: string|number|boolean, props: Object =  {}, rest: Object = {}) {
    super(props, rest);
    this.data(data_in);
  }

  data = (val?: string|number|boolean) : string|number|boolean => {
    /* Setter/getter.  Checks to make sure the data is a leaf.
     * Data cannot be reset to undefined.  To do that, you need to deleteData().*/
    if (!is_undefined(val)) {
      if ((!(is_string(val)) && !(is_number(val)) && !is_boolean(val)) ||
          Array.isArray(val)) {
        throw Error("Data is not a supported type.");
      } 
      this._data = val;
    }
    return this._data;
  }

  deleteData = () : void => {
    /* Sets the value for _data to undefined. */
    this._data = undefined;
  }

  templateData = () : TemplateData => {
    return new TemplateData(this.props, this.rest);
  }
}

import React, { useState, useEffect, useRef } from 'react';
import { GridLocation } from '../../objects/grid-location.ts';
import { with_template_data } from '../../objects/template-data/template-data-utils.ts';
import { infer_templated_object_using_types } from '../../../src/components/dantec-field/dantec-field-defaults.ts'
import invariant from 'tiny-invariant';
import { path_arr_to_path } from './path-bar.tsx';
import { draggable } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { is_string } from '../../utils/type-utils.ts'
import './editor-frame.scss';

/*********** Types ********************************/
// Folder is what will be displayed to indicate object.
// List is what will be displayed to indicate array.
// Metadata is what will be displayed to indicate any standard primitives.
// Special is what will be dispalyed to indicate special metadata types.
export const elementOrderTypes = ["Folder", "Metadata", "List", "File"] as const;
type ElementOrderType = typeof elementOrderTypes[number];

/************ Helper classes and functions *******************/

/* ERROR HANDLING. */
export class NoJSONPathError extends Error {
  /* Custom error for handling non-existing paths. */
  constructor(path: string) {
    super("JSON object does not have the path " + path);
    this.name = "NoJSONPathError";
    Object.setPrototypeOf(this, NoJSONPathError.prototype);
  }
}

function get_node(data: any,
                  pathArr: (string|number)[], 
                  origPathArr : (string|number)[] = []
                 ): any {
  /* Dereference a nested object with an array of "keys" or
   * throws an error when de-refencing cannot be done. */
  for (const element of pathArr) {  //Iterate through the tree nodes.
    // Check element type and existence.
    if (Array.isArray(data)) {
      if (!Number.isInteger(element) || typeof data[element] === undefined) {
        throw new NoJSONPathError(path_arr_to_path(origPathArr.cat(input)));
      }
    } else { // Is object.
      if (!(element in data)) {
        throw new NoJSONPathError(path_arr_to_path(origPathArr.cat(input)));
      }
    }
    data = data[element];
  }
  return data;
}

function set_node(data: any,
                  pathArr: (string|number)[], 
                  val: any,
                  origPathArr : (string|number)[] = []
                 ): void {
  /* Dereference a nested object with an array of "keys" up through the
   * penultimate key then uses this ultimate key to set
   * the value.
   * Throws an error when de-refencing cannot be done. */
  const node = get_node(data, pathArr.slice(0, pathArr.length - 1), origPathArray);
  // Add template data to the nodes that don't already have them (using
  // defaults introduced by type.
  val = with_template_data(val, infer_templated_object_using_types(val));
  node[pathArr[pathArr.length - 1]] = val;
}

function partition_elements(obj: object, reverseSort: boolean = false) {
  /* Goes through the input object an object classifying whether
   * the value for a key is itself an object, array, or field (primitive).
   * and stores the key value pairs in sorted order within the category. */
  const elements = {"objects": [], "arrays": [], "fields": [], "files": []};
  const keys = Object.keys(obj);
  reverseSort ? keys.sort().reverse() : keys.sort();
  for (const key of keys) {
    const val = obj[key];
    if (typeof val === undefined || val == null) { continue; }
    if (val instanceof LeafWithTemplateData) {
      if (val.data() == undefined) { continue; }
      elements.fields.push({key:key, val: val.data()});
    } else if (Array.isArray(val)) {
      elements.arrays.push({key:key, val: val});
    } else if (typeof val === "object") {
       elements.objects.push({key:key, val: val});
    }
  }
  return elements;
}

/*********** Component functions ******************/

export function LevelEditor({dataContext, navigationContext}) : React.JSX.Element {
  /* Displays and allows editing of object contents.
   * A level is all of the contents until the next object. */
  const name : string = "level-editor";
  const {reverseSort, setReverseSort} = useState<boolean>(false);
  const levelData = get_node(dataContext.data, navigationContext.pathArr);
  const canCopy : string[] = ["level-element"];
  //const elements = partition_elements(levelData);

  const editorRef = useRef(null); // For making this object a drop target.

  useEffect(() => {
    const el =  editorRef.current;
    invariant(el);
    return dropTargetForElements({
      element: el,
    });
  }, []);

  useEffect(() => {
    return monitorForElements({
      onDrop({ source, location }) {
        const destination = location.current.dropTargets[0];
        if (!destination) {
          // if dropped outside of any drop targets
          return;
        }
        const droppedName = source.data.name;
        if (!(canCopy.includes(droppedName))) {
          // Only supported objects can be dropped.
          return;
        }
        const key = source.data.key;
        const val = source.data.val;
        if (!is_string(key) || typeof val === undefined || val == null) {
          return;
        }
        const clonedData = JSON.parse(JSON.stringify(dataContext.data));
        const clonedVal = JSON.parse(JSON.stringify(val));
        set_node(clonedData, [...pathArr, key], clonedVal);
        dataContext.setData(clonedData);
      },
    });
  }, []);

  function addNewFolder(key: string) {
    /* Entry needs to be through a key-field. */
    if (key in levelData) {
      // Create a confirmation dialog
      // as data will be overwritten.
    }
    const clonedData = JSON.parse(JSON.stringify(dataContext.data));
    set_node(clonedData, [...pathArr, key], {});
    dataContext.setData(clonedData);
  }

  function addNewList(key: string) {
    /* Entry needs to be through a key-field. */
    if (key in levelData) {
      // Create a confirmation dialog
      // as data will be overwritten.
    }
    const clonedData = JSON.parse(JSON.stringify(dataContext.data));
    set_node(clonedData, [...pathArr, key], {});
    dataContext.setData(clonedData);
  }

  function addNewField(key: string, value: any, dantecFieldType: DantecFieldType) {
  }

  return (
      <div className={name}> </div>
  )
}

function LevelElement({key, val, type}) : React.JSX.Element {
  const name : string = "editor-level-element";
  const elementRef = useRef(null);  // To make this element draggable.
  const handleRef = useRef(null);  // To have a ref to make the key the drag-handle.


  /*
  useEffect(() => {
    const el = editorRef.current;
    const handle = handleRef.current;
    invariant(el);
    return draggable({
      element: el,
      dragHandle: handle,
      getInitialData: () => ({name, key, val}),
      onDragStart: () => setDragging(true),
      onDrop: () => setDragging(false)
    });
   }, [location]);
  */

}

function Leaf({key, val})  {
  const name : string = "editor-leaf";

  return (
    <div className={name} key={key} val={val}>
      <div className="editor-key" />
    </div>
  )
}

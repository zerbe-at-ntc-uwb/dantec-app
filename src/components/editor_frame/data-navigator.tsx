import React, { useState } from 'react';
import { is_string } from '../../utils/type-utils.ts'
import './editor-frame.scss';
import { PathBar } from './path-bar.tsx'
import { LevelEditor } from './level-editor.tsx'

/*********** Component functions ******************/

export function DataNavigator({dataContext}) : React.JSX.Element {
  /* Component that adds the path and allows for moving around within the data. */
  const name: string = "data-navigator";
  const [pathArr, setPathArr] = useState([]);

  function load(params : object|string): void {
    // First load data.
    dataContext.load(params);
    if (!is_string(params)) {
      params = JSON.stringify(params);
    }
    params = JSON.parse(params);  // Will deep copy if object now.
    try {
      setPathArr(params.pathArr);
    } catch (error) {
      alert(error.message);
    }
  }

  function simplify() : object {
    /* Creates an object for persisting.*/
    return {...(dataContext.simplify()), pathArr: pathArr};
  }

  function save() : string {
    /* Creates a string from the object made for persisting.*/
    return JSON.stringify(simplify());
  }

  function root(): void {
    /* Returns the full object stored in the editor frame.*/
    if (pathArr.length == 0) {
      return;
    }
    setPathArr([]);
  }

  function down(input : (string|number|(string|number)[]),
                from_root : boolean = false ) : void {
    /* Navigates down the nodes of the object by the list of input keys (or single
     * input key) relative to the current node and returns the pointer to the new
     * current node. */
    if (!Array.isArray(input)) { input = [input]; }
    if (from_root) {
      setPathArr(input);
    } else {
      setPathArr([...pathArr, ...input]);
    }
  }

  function up() : void {
    /* Navigates the pointer to the next Object node that is closer to the root
     * node of the tree.*/
    if (pathArr.length == 0) { return; }
    const newPathArr = pathArr.slice(0, pathArr.length - 1);  // clone most of current pathArr.
    while ((newPathArr.length > 0) && 
           Number.isInteger(newPathArr[newPathArr.length - 1])) {
      // Goes to the next object node.
      newPathArr.pop();
    }
    setPathArr(newPathArr);
  }

  const navigationContext = {pathArr: pathArr,
                             setPathArr: setPathArr,
                             root: root,
                             down: down,
                             up: up};

  return (
    <div className={name}>
      <PathBar navigationContext={navigationContext} />
    </div>
  )
      // <LevelEditor dataContext={dataContext} navigationContext={navigationContext} />
}

import React, { useState, useEffect, useRef } from 'react';
import {GridLocation} from '../../objects/grid-location.ts';
import {DragHandle} from './small-icons.tsx';
import invariant from 'tiny-invariant';
import { draggable } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { is_string } from '../../utils/type-utils.ts';
import { generic_simplify } from '../../utils/simplify.ts';
import { with_template_data, extract_data, extract_template } from '../../objects/template-data/template-data-utils.ts';
import { infer_templated_object_using_types } from '../dantec-field/dantec-field-default.ts';
import { DataNavigator } from './data-navigator.tsx';
import './editor-frame.scss';

/*********** Component functions ******************/

export function EditorFrame({initialLocation = {x:10, y:10}}) : React.JSX.Element {
  /* Container within which the data is displayed and manipulated. */
  const name = "editor-frame";
  const allowable_in = ["desktop"];
  const [dragging, setDragging] = useState<boolean>(false);
  const [location, setLocation] = useState<GridLocation>(initialLocation);
  const editorRef = useRef(null);  // To make this element draggable.
  const handleRef = useRef(null);  // To have a ref to make the header the drag-handle.

  const [data, setData] = useState({});  // The data we are interested in.

  function load(params : Object|string): void {
    /* Instantiation from an object or JSON-formatted string. */
    // Handle potential type conversion
    if (!is_string(params)) {
      params = JSON.stringify(params);
    }
    params = JSON.parse(params);
    if ("data" in params) {
      // Integrating leaf nodes with template data
      // so that all terminal nodes are LeafWithTemplateData nodes.
      if ("template_data" in params) {
        setData(with_template_data(params.data, params.template_data));
      } else {
        template_data = infer_templated_object_using_types(params.data);
        setData(with_template_data(params.data, template_data));
      }
    } else {
      let msg: string = "Data loading into EditorFrame does not have the correct structure."
      msg += " Object must have data attribute.";
      throw Error(msg);
    }
  }

  function simplify() : Object {
    /* Creates an object for persisting.*/
    return {data: extract_data(data), template_data: extract_template(data)};
  }

  function save() : string {
    /* Creates a string from the object made for persisting.*/
    return JSON.stringify(simplify());
  }

  /* Context to pass data to children. */
  const dataContext = {data: data,
                       setData: setData,
                       simplify: simplify,
                       load: load};

  useEffect(() => {
    /* Necessary to use atlaskit pragmatic drag and drop.
     * Sets up hand for moving editor around desktop.*/                     
    const el = editorRef.current;
    const handle = handleRef.current;
    invariant(el);
    return draggable({
      element: el,
      dragHandle: handle,
      getInitialData: () => ({name, location, setLocation}),
      onDragStart: () => setDragging(true),
      onDrop: () => setDragging(false)
    });
   }, [location]);

  

  function dynamicStyle(): Object {
    /* Defines how the style of the original object will be redefined
     * dynamically. */
    let dragging_style = dragging ? {opacity: 0} : {left: location.x, top: location.y};
    return dragging_style;
  }

  return (
    <div className={name} style={dynamicStyle()} ref={editorRef}>
      <EditorHeader handleRef={handleRef} />
      <DataNavigator dataContext={dataContext}/>
    </div>
  )
}

function EditorHeader({handleRef}) : React.JSX.Element {
  /* Displays the name of the Editor Frame and provides a handle for dragging.*/
  const name = 'editor-header';
  const displayName = "Editor";
   return (
     <div className='editor-header' ref={handleRef}>
       <DragHandle/>
       {displayName}
     </div>
   )
}

import { useState, useEffect, useRef } from 'react';
import {GridLocation, add, subtract} from '../../objects/grid-location.ts';
import invariant from 'tiny-invariant';
import {EditorFrame } from '../editor_frame/editor-frame.tsx';
import { dropTargetForElements, monitorForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import './desktop.scss';

/*********** Component functions ******************/
export function Desktop() {
  // Styles is passed in to allow external configuration.
  const name : string = 'desktop';
  const canContain = ["editor-frame"];
  const desktopRef = useRef(null);

  useEffect(() => {
    /* Necessary for using altlaskit pragmatic drag and drop.
     * Sets the desktop as a drop target. */
    const el =  desktopRef.current;
    invariant(el);
    return dropTargetForElements({
      element: el,
    });
  }, []);


  useEffect(() => {
    /* Necessary for using atlaskit pragmatic drag and drop.
     * Sets up what happens when object is dropped onto desktop,
     * i.e. allowing moving of elements . */
    return monitorForElements({
      onDrop({ source, location }) {
        const destination = location.current.dropTargets[0];
        if (!destination) {
          // if dropped outside of any drop targets
          return;
        }
        const droppedName = source.data.name;
        if (!(canContain.includes(droppedName))) {
          // Only supported objects can be dropped.
          return;
        }
        const initialLoc : GridLocation = source.data.location;
        const setLocation = source.data.setLocation;
        if (initialLoc.x == undefined || initialLoc.y == undefined || typeof setLocation !== 'function') {
          return;
        }
        const initialCursorPos = new GridLocation(location.initial.input.clientX, location.initial.input.clientY);
        const finalCursorPos = new GridLocation(location.current.input.clientX, location.current.input.clientY);
        const cursorPosChange = subtract(finalCursorPos, initialCursorPos);

        setLocation(add(initialLoc, cursorPosChange));
      },
    });
  }, []);

  return (
    <div className={name} ref={desktopRef}>
    <EditorFrame />
    </div>
  )
}

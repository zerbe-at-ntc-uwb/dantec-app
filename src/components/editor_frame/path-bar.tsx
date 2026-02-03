import React from 'react';
import './editor-frame.scss';

/************** Helper functions **********************/

export function path_arr_to_path(path_arr, delim = "/") {
  return delim + path_arr.join(delim);
}

export function path_to_path_arr(path, delim = "/") {
  return path.split(delim);
}

/*********** Component functions ******************/

export function PathBar({navigationContext}) : React.JSX.Element {
  const name : string = "path-bar";

  return (
    <div className={name}>
      {path_arr_to_path(navigationContext.pathArr)}
    </div>
  )
}

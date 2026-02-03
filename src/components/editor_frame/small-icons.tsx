/* A collection of UI icons to indicate state and type of elements within tree. */

import ChevronDownIcon from '@atlaskit/icon/core/chevron-down';
import ChevronUpIcon from '@atlaskit/icon/core/chevron-up';
import DragHandleVerticalIcon from '@atlaskit/icon/core/drag-handle-vertical';
import FieldIcon from '@atlaskit/icon/core/field';
import FolderClosedIcon from '@atlaskit/icon/core/folder-closed';
import FolderOpenIcon from '@atlaskit/icon/core/folder-open';
/*********** Component functions ******************/

export function ArrayIcon({open = false}) : React.JSX.Element {
  if (open) {
    return (<ChevronUpIcon size="small" />);
  }
  return (<ChevronDownIcon size="small" />);
}

export function DragHandle() {
  return (<DragHandleVerticalIcon size="small" />);
}

export function AttributeIcon() {
  return (<FieldIcon size="small" />);
}

export function ObjectIcon({open = false}) : React.JSX.Element {
  if (open) {
    return (<FolderOpenIcon size="small" />);
  }
  return (<FolderClosedIcon size="small" />);
}

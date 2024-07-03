import React, {ReactNode} from 'react';
import {PlusCircle} from "lucide-react";
import {Button} from "../shadcn/button";
type Props = {
label: ReactNode;
onClick: VoidFunction;
disabled?: boolean
}
const AddMore = (props: Props) => {
    return (
      <Button
        disabled={props.disabled}
        size="sm"
        variant="default"
        className="gap-1 focus:outline-none focus:ring-4 focus:ring-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:shadow-md dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:text-white"
        onClick={event => {
          event.preventDefault()
          props.onClick()
        }}
      >
        <PlusCircle className="size-4" />
        {props.label}
      </Button>
    )
};

export default AddMore;
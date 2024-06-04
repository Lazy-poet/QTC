import React, {ReactNode} from 'react';
import {PlusCircle} from "lucide-react";
type Props = {
label: ReactNode;
onClick: VoidFunction;
disabled?: boolean
}
const AddMore = (props: Props) => {
    return (
        <a
            href="#"
            onClick={e => {
                e.preventDefault()
            props.onClick()
            }}
            className={`flex w-fit gap-1 flex-shrink-0 items-center text-base font-medium text-blue-600 dark:text-blue-500  ${props.disabled ? 'cursor-not-allowed text-[currentColor] no-underline opacity-50 dark:text-[currentColor]' : 'underline'}`}
        >
            <PlusCircle className="size-[18px]" />
            <>
            {props.label}
              </>
        </a>
    );
};

export default AddMore;
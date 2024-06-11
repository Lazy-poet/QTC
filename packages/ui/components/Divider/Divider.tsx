import React, {ReactNode} from 'react';

type Props = {
    /**
     * Element to be displayed between divider
     */
    children: ReactNode
}
const Divider = ({children}: Props) => {
    return (
        <div className={'m-0 my-4 shrink-0 border-0 border-gray-900/0.2 dark:border-gray-400 flex whitespace-nowrap text-center before:w-full before:content-[""] before:border-t-gray-200 dark:before:border-t-gray-700 before:self-center before:border-t-2 after:w-full dark:after:border-t-gray-700 after:border-t-gray-200 after:border-t-2 after:content-[""] after:self-center '}>
            <span className={'inline-block px-[0.6rem] text-gray-500 dark:text-gray-400 '}>{children}</span>
        </div>

    );
};

export default Divider;
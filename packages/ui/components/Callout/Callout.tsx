import React, {ReactNode} from 'react';
type Props ={
    content: ReactNode
}
const Callout = ({content}: Props) => {
    return (

        <div
            data-testid="callout"
            className=" bg-[#FFEC51] p-[30px] text-gray-900 text-center w-full sm:w-[350px] max-w-[calc(100vw-40px)] my-10 relative sm:ml-[30px]">
            <div
                className="absolute left-[60px] bottom-[14px] sm:left-0 sm:-translate-x-full sm:top-1/2 sm:-translate-y-1/2 h-0 w-0 border-t-[#FFEC51] border-x-transparent border-b-transparent sm:border-y-transparent  sm:border-r-[#FFEC51] sm:border-l-transparent border-x-[15px] border-b-0 border-t-[15px] sm:border-y-[30px] sm:border-l-0 sm:border-r-[30px]"/>
            {content}
        </div>
    );
};

export default Callout;
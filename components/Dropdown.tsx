import React, {MouseEvent} from 'react';
import Portal from "@/components/Portal";
import {useSystemValues} from "@/contexts/ValueContext";
import {STEP} from "@/libs/constants";
import {toast} from "sonner";

const Dropdown = () => {
    const {
        refunds,
        setRefunds,
        setLendersData,
        lendersData,
        setEditingSummary,
        setStep,
        tableMenuPosition,
        setTableMenuPosition
    } = useSystemValues()
    const clear = () => {
        setTableMenuPosition(prev => ({...prev, show: false, id: ''}))
    }
    return (
        <div className={"relative w-fit"}>
            {tableMenuPosition.show && <Portal>
                <div className={'absolute top-0 left-0 w-screen h-screen bg-gray-50/0.5'} onClick={clear}/>
                <div id="dropdownDots"
                     style={{
                         left: tableMenuPosition.x,
                         top: tableMenuPosition.y
                     }}
                     className="fixed z-50 bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700 dark:divide-gray-600">
                    <ul className="py-2 text-sm text-gray-700 dark:text-gray-200"
                        aria-labelledby="dropdownMenuIconButton">
                        <li>
                            <a href="#"
                               onClick={(e) => {
                                   e.preventDefault();
                                   setEditingSummary(true)
                                   setStep(STEP.REFUNDS)
                                   clear()
                               }}
                               className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Edit</a>
                        </li>
                        <li>
                            <a href="#"
                               onClick={(e) => {
                                   e.preventDefault();
                                   const lender = tableMenuPosition.id;
                                   delete refunds[lender];
                                   toast.dismiss(`${lender}-refund-tax-toast`)
                                   toast.dismiss(`${lender}-refund-amount-toast`)
                                   toast.dismiss(`${lender}-refund-year-toast`)
                                   setLendersData({
                                       ...lendersData,
                                       selectedLenders: lendersData.selectedLenders.filter(l => l !== lender)
                                   })
                                   setRefunds({...refunds});
                                   clear()
                               }}
                               className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Delete</a>
                        </li>
                    </ul>
                </div>
            </Portal>}

        </div>
    );
};

export const Meatballs = ({id}: { id: string }) => {
    const {setTableMenuPosition, tableMenuPosition} = useSystemValues()
    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
        if (!tableMenuPosition.show || tableMenuPosition.id !== id) {
            setTableMenuPosition({x: e.clientX + -170, y: e.clientY + 20, show: true, id});
        }
    }
    return <button
        onClick={handleClick}
        className="76inline-flex items-center p-2 text-sm font-medium text-center text-gray-900 bg-white rounded-lg hover:bg-gray-100 focus:ring-4 focus:outline-none dark:text-white focus:ring-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
        type="button">
        <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor"
             viewBox="0 0 4 15">
            <path
                d="M3.5 1.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm0 6.041a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm0 5.959a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"/>
        </svg>
    </button>
}

export default Dropdown;
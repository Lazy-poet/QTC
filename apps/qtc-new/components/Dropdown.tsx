import { MouseEvent, useEffect } from 'react';
import Portal from "@/components/Portal";
import { useSystemValues } from "@/contexts/ValueContext";
import { STEP } from "@qtc-repo/common/constants";
import Utils from "@qtc-repo/common/utils";

const Dropdown = () => {
    const {
        refunds,
        setRefunds,
        setLendersData,
        lendersData,
        setEditingSummary,
        setStep,
        tableMenuPosition,
        setTableMenuPosition,
        showBackdrop
    } = useSystemValues()
    const clear = () => {
        setTableMenuPosition(prev => ({ ...prev, show: false, id: '' }));
        Utils.enableScroll()

    }
    useEffect(() => {
        if (showBackdrop) return
        if (tableMenuPosition.show) {
            Utils.disableScroll()
        } else {
            Utils.enableScroll()
        }
    }, [tableMenuPosition.show]);
    return (
        <div className={"absolute w-fit"}>
            {tableMenuPosition.show && <Portal>
                <div className={'fixed top-0 left-0 w-screen h-screen bg-gray-50/0.5'} onClick={clear} />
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
                                    const [lender, year] = tableMenuPosition.id.split('-');
                                    refunds[lender] = refunds[lender].filter(({ year: payout_year }) => payout_year?.toString() !== year?.toString())
                                    if (refunds[lender].length === 0) {
                                        setLendersData({
                                            ...lendersData,
                                            selectedLenders: lendersData.selectedLenders.filter((l) => l !== lender),
                                        });
                                    }

                                    setRefunds({ ...refunds });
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

export const Meatballs = ({ id }: { id: string }) => {
    const { setTableMenuPosition, tableMenuPosition } = useSystemValues()
    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
        let y = e.clientY;
        if (window.innerHeight - y < 105) {
            y = y - 130
        }
        if (!tableMenuPosition.show || tableMenuPosition.id !== id) {
            setTableMenuPosition({ x: e.clientX + -170, y: y + 20, show: true, id });
        }

    }
    return <button
        onClick={handleClick}
        className="inline-flex items-center p-2 text-sm font-medium text-center text-gray-900 bg-white rounded-lg hover:bg-gray-100 focus:ring-4 focus:outline-none dark:text-white focus:ring-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
        type="button">
        <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor"
            viewBox="0 0 16 3">
            <path
                d="M2 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm6.041 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM14 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z" />
        </svg>
    </button>
}

export default Dropdown;
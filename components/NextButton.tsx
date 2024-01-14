import {useSystemValues} from "@/contexts/ValueContext";
import InputHelper from "./InputHelper";
import SslSecure from "./SslSecure";
import {MouseEvent} from "react";

type Props = {
    onClick: (e: MouseEvent<HTMLButtonElement>) => void;
    timer?: string;
    label?: string;
    helper?: string | any;
    noRef?: boolean
    secure?: boolean
};

const NextButton = ({
                        onClick,
                        timer = "",
                        label = "Next",
                        helper = "",
                        noRef,
                        secure = true
                    }: Props) => {
    const {nextButtonRef, stepLoading} = useSystemValues();
    return (
        <div className="w-full text-gray-500 px-1">
            <ul className="grid gap-6 w-full md:grid-cols-2">
                <li className="md:col-span-2">
                    <div>
                        <button
                            {...(!noRef && {ref: nextButtonRef})}
                            id="btnNext"
                            className="inline-flex justify-between items-center p-5 w-full focus:outline-none text-white ring-4 ring-[#00A400] bg-[#00A400] hover:bg-[#00A100] focus:ring-4 focus:ring-green-300 font-medium rounded-lg dark:bg-[#00A400] dark:hover:bg-[#00A100] dark:focus:ring-green-800"
                            onClick={onClick}
                        >
                            <div className="flex-grow">
                                <div className="w-full flex flex-col justify-center items-center text-lg font-semibold">
                                    <div className="flex gap-2.5 items-center">
                                        {stepLoading ? (
                                            <>

                                                <svg
                                                    aria-hidden="true"
                                                    role="status"
                                                    className="inline w-5 h-5 me-3 text-white animate-spin"
                                                    viewBox="0 0 100 101"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <path
                                                        d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                                                        fill="#E5E7EB"
                                                    />
                                                    <path
                                                        d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                                                        fill="currentColor"
                                                    />
                                                </svg>
                                                Loading...
                                            </>
                                        ) : (
                                            <span>{label}</span>
                                        )}
                                    </div>
                                    {timer && (
                                        <div className="flex justify-center items-center space-x-2 text-sm font-medium">
                                            <svg
                                                width="14"
                                                height="14"
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    clipRule="evenodd"
                                                    d="M5.11409 6H8V8H2V1.99121H4V4.25645C6.23708 1.91056 8.78663 1 12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12H3C3 16.9706 7.02944 21 12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C9.15922 3 7.04466 3.79137 5.11409 6ZM13 11H17V13H11V6H13V11Z"
                                                />
                                            </svg>
                                            <span>{timer}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <svg
                                aria-hidden="true"
                                className="ml-3 w-6 h-6"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                                    clipRule="evenodd"
                                ></path>
                            </svg>
                        </button>
                        {helper && <InputHelper>{helper}</InputHelper>}
                        {secure && <SslSecure/>}
                    </div>
                </li>
            </ul>
        </div>
    );
};

export default NextButton;

import {useSystemValues} from "@qtc-repo/common/contexts/SharedContext";
import LinkText from "../../LinkText/LinkText";
import {PDFTYPE} from "@qtc-repo/common/constants";

const Footer = () => {
    const {openPdf} = useSystemValues();
    return (

        <footer
            className="relative z-20 w-full lg:max-w-[calc(100%-28rem)] p-4 bg-white border-t border-gray-200 shadow md:flex md:items-center md:justify-between md:p-6 dark:bg-gray-800 dark:border-gray-600">
    <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">© 2023 Quick Tax Claims Limited. All Rights Reserved.
    </span>
            <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-gray-500 dark:text-gray-400 sm:mt-0">
                <li className={'me-4 md:me-6'}>
                    <LinkText text={"Terms of Engagement"}
                              onClick={() => openPdf(PDFTYPE.TERMS_OF_ENGAGEMENT)}/>
                </li>
                <li className={'me-4 md:me-6'}>
                    <LinkText text={"Privacy Policy"} onClick={() => openPdf(PDFTYPE.PRIVACY_POLICY)}/>
                </li>
            </ul>
        </footer>
    );
};

export default Footer;

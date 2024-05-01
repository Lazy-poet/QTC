import {useSystemValues} from "@/contexts/ValueContext";
import Link from "next/link";
import Logo from "./Logo";
import {THEME, useThemeContext} from "@qtc-repo/common/contexts/ThemeContext";

const Footer = () => {
    const {openPdf} = useSystemValues();
    const {theme} = useThemeContext()
    return (
        <footer className="px-4 py-16 bg-white dark:bg-gray-800 relative z-20">
            <div className="mx-auto max-w-screen-xl text-center">
                <div className="w-max mx-auto">
                    <Logo dark={theme === THEME.LIGHT}/>
                </div>
                <div className="flex flex-col justify-start items-center gap-8 mt-6 text-center">
                    <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400">
                        Quick Tax Claims Limited | Company Number: 14377745 | Address: International House, 61 Mosley
                        Street, Manchester, M2 3HZ | info@quicktaxclaims.co.uk{" "}
                    </p>
                    <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400">
                        Quick Tax Claims Limited provides services in line with its {" "}
                        <a
                            href="#"
                            className="text-blue-600 dark:text-blue-500 underline"
                            onClick={(e) => {
                                e.preventDefault();
                                openPdf("Terms of Engagement.pdf");
                            }}
                        >
                            Terms of Engagement
                        </a>{" "}and{" "}
                        <a
                            href="#"
                            className="text-blue-600 dark:text-blue-500 underline"
                            onClick={(e) => {
                                e.preventDefault();
                                openPdf("privacy-policy.pdf");
                            }}
                        >
                            Privacy Policy
                        </a>
                    </p>
                    <span className="w-full text-gray-500 sm:text-center dark:text-gray-400 text-sm">
            © 2023&nbsp;
                        <Link href="/" className="hover:underline">
              Quick Tax Claims Limited
            </Link>
            . All Rights Reserved.
          </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

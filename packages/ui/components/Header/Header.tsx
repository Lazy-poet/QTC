import {THEME, useThemeContext} from "@qtc-repo/common/contexts/ThemeContext";
import Flag from "../../../assets/images/union-flag.svg";
import Logo from "../../../../apps/qtc-new/components/Logo";
import Image from "next/image";
import Trustpilot from "../../../../apps/qtc-new/components/Trustpilot";
import {useSystemValues} from "@qtc-repo/common/contexts/SharedContext";
import {STEP} from "@qtc-repo/common/constants";

const Header = () => {
    const {theme, changeTheme} = useThemeContext();
    const {step} = useSystemValues();
    const toggleTheme = () => {
        if (theme === THEME.LIGHT) {
            changeTheme(THEME.DARK);
        } else if (theme === THEME.DARK) {
            changeTheme(THEME.LIGHT);
        }
    };

    return (
        <header className="bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-900 z-20 relative">
            <nav className="max-w-screen-xl mx-auto px-4 md:px-20 py-6 border-gray-200 ">
                <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl gap-2">
                    <Logo dark={theme === THEME.LIGHT}/>
                    {step > STEP.INIT && (
                        <div className="hidden md:flex justify-center flex-1">
                            <Trustpilot/>
                        </div>
                    )}
                    <div className=" flex justify-end">
                        <Image
                            className="w-10 md:w-12 max-h-full"
                            src={Flag}
                            alt="uk logo"
                        />
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;

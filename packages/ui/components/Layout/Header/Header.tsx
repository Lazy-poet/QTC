import { THEME } from "@qtc-repo/common/contexts/ThemeContext";
import Flag from "../../../../assets/images/union-flag.svg";
import Logo from "qtc-new/components/Logo";
import Image from "next/image";

const Header = ({ theme }: { theme: THEME }) => {
  return (
    <header className="bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-900 z-20 relative">
      <nav className="max-w-screen-xl mx-auto px-4 md:px-20 py-6 border-gray-200 ">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl gap-2">
          <Logo dark={theme === THEME.LIGHT} />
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

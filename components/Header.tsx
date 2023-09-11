import Link from "next/link";
import Head from "next/head";
import { THEME, useThemeContext } from "@/contexts/ThemeContext";
import Flag from "../public/images/union-flag.svg";
import Logo from "./Logo";
import Image from "next/image";
import Trustpilot from "./Trustpilot";
import { useSystemValues } from "@/contexts/ValueContext";
const Header = () => {
  const { theme, changeTheme } = useThemeContext();
  const { ready } = useSystemValues();
  const toggleTheme = () => {
    if (theme === THEME.LIGHT) {
      changeTheme(THEME.DARK);
    } else if (theme === THEME.DARK) {
      changeTheme(THEME.LIGHT);
    }
  };

  return (
    <header className="bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 z-20 relative">
      <Head>
        {/* Review Script */}
        <script
          defer
          async
          src="https://cdn.trustindex.io/loader.js?13af5d813e3e503aa57601c3555"
        ></script>
      </Head>
      <nav className="max-w-screen-xl mx-auto px-4 md:px-20 py-6 border-gray-200 ">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl gap-2">
          <Logo />
          {ready && (
            <div className="hidden md:flex justify-center flex-1">
              <Trustpilot />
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

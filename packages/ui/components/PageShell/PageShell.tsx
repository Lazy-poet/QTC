import { type ReactNode } from "react";

interface PageShellProps {
  children: ReactNode;
}

const PageShell = ({ children }: PageShellProps) => {
  return (
    <div className="flex min-h-screen w-full justify-center">
      <div className="max-w-3xl lg:flex-[0.65] w-full h-full bg-white dark:bg-gray-900 p-10">
        {children}
      </div>
      <div className="hidden sm:block md:block lg:block xl:block lg:flex-[0.35] bg-[blue]"></div>
    </div>
  );
};

export default PageShell;

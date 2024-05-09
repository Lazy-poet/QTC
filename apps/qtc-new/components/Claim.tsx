import SidePanel from "@/components/SidePanel";
import { useSystemValues } from "@/contexts/ValueContext";
import PageShellForm from "@qtc-repo/ui/components/PageShell/PageShellForm";
import { ReactNode } from "react";

export const calculateOurFee = (value: number) => {
  let feePercentage = 48;
  return +((value / 100) * feePercentage).toFixed(2);
};
interface PageShellProps {
  children: ReactNode;
}

const Claim = ({ children }: PageShellProps) => {
  const { claimValue, step } = useSystemValues();
  return (
    <section>
      <div className="max-w-screen-xl lg:flex justify-start">
        <div className="flex items-start mx-auto lg:w-[45rem] px-4 sm:px-8 xl:px-0">
          {children}
        </div>
        <div className="hidden w-full max-w-md p-12 lg:h-auto lg:block" />

        <div className="z-10">
          <SidePanel amount={claimValue} step={step} />
        </div>
      </div>
    </section>
  );
};

export default Claim;

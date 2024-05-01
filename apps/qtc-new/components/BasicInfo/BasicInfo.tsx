import Name from "@/components/BasicInfo/Name";
import DOB from "@/components/BasicInfo/DOB";

const BasicInfo = () => {
    return (
        <div className={'w-full sm:col-span-2 flex flex-col gap-5'}>
            <Name/>
            <DOB/>
        </div>
    );
};

export default BasicInfo;

import Name from "@/components/BasicInfo/Name";
import DOB from "@/components/BasicInfo/DOB";

const BasicInfo = ({hero = true}: { hero?: boolean }) => {
    return (
        <div className={'w-full sm:col-span-2 flex flex-col gap-5'}>
            <Name hero={hero}/>
            <DOB/>
        </div>
    );
};

export default BasicInfo;

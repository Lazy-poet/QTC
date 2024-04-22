import React from "react";
import Contact from "@/components/steps/Contact";
import Address from "@/components/steps/Address";

const TempDetails = () => {
    return (
        <div className="max-h-0 absolute overflow-hidden">
            <Contact offscreen/>
            <Address offscreen/>
        </div>
    );
};

export default TempDetails;

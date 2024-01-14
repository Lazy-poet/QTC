import React from "react";
import Contact from "@/components/steps/Contact";

const TempDetails = () => {
    return (
        <div className="max-h-0 absolute overflow-hidden">
            <Contact offscreen/>
        </div>
    );
};

export default TempDetails;

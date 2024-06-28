import { useEffect, useState } from "react";

const useViewportSize = () => {
    const [viewportWidth, setViewportWidth] = useState(0);
    const [viewportHeight, setViewportHeight] = useState(0);

    useEffect(() => {
        const handleResize = () => {
            setViewportWidth(window.innerWidth);
            setViewportHeight(window.innerHeight);
        };

        // Initial viewport width
        setViewportWidth(window.innerWidth);
        setViewportHeight(window.innerHeight);

        // Event listener for window resize
        window.addEventListener('resize', handleResize);

        // Clean up the event listener
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return {width: viewportWidth, height: viewportHeight}
};

export default useViewportSize;
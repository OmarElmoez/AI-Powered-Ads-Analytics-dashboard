import { useState, useEffect } from "react";

export const useScrollNavbar = () => {
    const [show, setShow] = useState(true);
    const [isFixed, setIsFixed] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);

    const controlNavbar = () => {
        const currentScrollY = window.scrollY;

        setIsFixed(currentScrollY > 50);

        if (currentScrollY > lastScrollY && currentScrollY > 50) {
            setShow(false);
        } else {
            setShow(true);
        }

        setLastScrollY(currentScrollY);
    };

    useEffect(() => {
        window.addEventListener("scroll", controlNavbar);

        return () => {
            window.removeEventListener("scroll", controlNavbar);
        };
    }, [lastScrollY]);

    return { show, isFixed };
};

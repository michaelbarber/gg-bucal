"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Header() {

    const [show, setShow] = useState(true);
    const [lastY, setLastY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > lastY) {
                setShow(false); // scrolling down
            } else {
                setShow(true); // scrolling up
            }
            setLastY(window.scrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastY]);

    return (
        <motion.header
            initial={{ y: 0 }}
            animate={{ y: show ? 0 : "-100%" }} // "-100%" moves the header completely out of view, no matter its height
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md shadow-sm"
        >
            <div className="max-w-8xl mx-auto flex items-center px-6 py-6">
                <img src="/Wellness Bucal by GG_logo-34.png" alt="GG Bucal Logo" className="h-10 sm:h-12 md:h-16 object-contain"/>
                <nav className="flex ml-auto gap-4 text-xs sm:text-sm md:text-base lg:text-lg">  {/*in a flex container, ml-auto pushes the element as far right as possible by taking up all available space on the left.*/}
                    <a href="#hero" className="hover:underline">Home</a>
                    <a href="#about me" className="hover:underline">About Me</a>
                    <a href="#services" className="hover:underline">Services</a>
                    <a href="#contact" className="hover:underline">Contact</a>
                </nav>
            </div>
        </motion.header>
    );
}

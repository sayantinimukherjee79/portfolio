import React, { useState, useRef, useEffect } from 'react'
import { GiHamburgerMenu } from "react-icons/gi";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    const listitems = [
        { name: "Home", link: "#home" },
        { name: "About", link: "#about" },
        { name: "Myskills", link: "#myskill" },
        { name: "Projects", link: "#projects" },
        { name: "Contact", link: "#contacts" }
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className='bg-black' ref={menuRef}>

            <div className='flex justify-between px-10 sm:px-20 md:px-32 lg:px-64 py-7 items-center'>

                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
                    S<span className="text-cyan-400">M</span>
                </div>

                {/* Desktop Menu */}
                <ul className='hidden xl:flex gap-16'>
                    {listitems.map((item, index) => (
                        <li key={index}>
                            <a
                                href={item.link}
                                className='text-white font-semibold text-xl hover:text-cyan-400'
                            >
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Hamburger */}
                <GiHamburgerMenu
                    size={30}
                    className='block xl:hidden text-white cursor-pointer'
                    onClick={() => setMenuOpen(!menuOpen)}
                />

            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <ul className='flex flex-col items-center gap-6 pb-6 xl:hidden'>
                    {listitems.map((item, index) => (
                        <li key={index}>
                            <a
                                href={item.link}
                                onClick={() => setMenuOpen(false)}
                                className='text-white text-lg hover:text-cyan-400'
                            >
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>
            )}

        </div>
    )
}

export default Navbar
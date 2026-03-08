import React, { useEffect, useState } from "react";
import { BiUpArrowAlt } from "react-icons/bi";

function ScrollToTop() {

  const [visible, setVisible] = useState(false);

  // show button when scrolling
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  };

  // scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  return (
    <>
      {visible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-cyan-400 text-black p-4 rounded-full shadow-lg hover:scale-110 transform duration-300"
        >
         <BiUpArrowAlt size={30}/>
        </button>
      )}
    </>
  );
}

export default ScrollToTop;
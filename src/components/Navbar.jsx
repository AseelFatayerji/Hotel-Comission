import { HashLink as NavLink } from "react-router-hash-link";
import { useState } from "react";
import { motion } from "framer-motion";

function Navbar({ isMobile }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header>
      <nav className="flex justify-between bg-black/25  text-white items-center w-screen px-4 py-3 select-none fixed top-0 left-0 z-20">
        <div className="">
          <img
            src="https://ik.imagekit.io/sas2seqly/LopInn/logo.png?updatedAt=1773022427960"
            alt="Land Of Peace"
            className="w-10 h-10 md:w-15 md:h-15"
          />
        </div>
        <div className="h-fit px-1 py-2 text-sm rounded-full justify-evenly gap-1 hidden font-bold md:text-lg md:px-4 md:gap-10 md:flex">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/Rooms">Rooms</NavLink>
          <NavLink to="/Availability">Availability</NavLink>
          <NavLink to="/Gallery">Gallery</NavLink>
          <NavLink to="/Contact">Contact</NavLink>
        </div>
        <div>
          <button
            className={`rounded-full Poppins bg-[#357A1E] hover:bg-[#649f3c] text-white font-medium text-sm transition-colors py-3.5 px-7 whitespace-nowrap ${
              isMobile ? "col-span-2 w-full" : "w-fit"
            }`}
            href="/Rooms"
            aria-label="book now button"
          >
            Book Now
          </button>
        </div>
        {/* <!-- From Uiverse.io by vk-uiux -->  */}
        {isMobile && (
          <div className={`  rounded-lg py-3 px-1 bg-[#357A1E] text-white/50`}>
            <div id="menuToggle" className="scale-75">
              <input
                id="checkbox"
                type="checkbox"
                checked={isOpen}
                onChange={() => setIsOpen(!isOpen)}
              />
              <label className="toggle" htmlFor="checkbox">
                <div className="bar bar--top"></div>
                <div className="bar bar--middle"></div>
                <div className="bar bar--bottom"></div>
              </label>{" "}
            </div>
          </div>
        )}

        {isOpen && (
          <motion.div
            className="absolute justify-end rounded-lg bg-[#357A1E] backdrop-blur-sm py-3 px-2 overflow-hidden text-center top-16 right-4 sm:hidden"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <nav className="  w-fit flex flex-col gap-3  items-end ">
              <NavLink to="/#Hero">Home</NavLink>
              <NavLink to="/#Rooms">Rooms</NavLink>
              <NavLink to="/#Contact">Contact</NavLink>
            </nav>
          </motion.div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;

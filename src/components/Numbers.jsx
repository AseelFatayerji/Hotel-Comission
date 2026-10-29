import React from "react";
import CountUp from "./interactive/CountUp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPercentage, faPlus } from "@fortawesome/free-solid-svg-icons";

function Numbers() {
  const getYear = new Date().getFullYear();
  const years = getYear - 2022;
  return (
    <div className="flex text-center justify-evenly px-20 py-10 text-5xl font-bold text-white bg-[#1f6f85]">
      <div className="border-r-3 border-r-neutral-300/30 pr-20 text-center items-center ">
        <CountUp
          from={0}
          to={years}
          mode="count"
          easing="easeOut"
          format="standard"
          separator=","
          direction="up"
          duration={2}
          delay={0}
          trigger="view"
          className="count-up-text px-2"
        />
        <h5 className="text-xl font-light text-neutral-300/60">Years</h5>
      </div>
      <div className="border-r-3 border-r-neutral-300/30 pr-20 text-center items-center ">
        <div className="flex items-center text-center">
          <CountUp
            from={0}
            to={300}
            mode="count"
            easing="easeOut"
            format="standard"
            separator=","
            direction="up"
            duration={1}
            delay={0}
            trigger="view"
            className="count-up-text "
          />
          <FontAwesomeIcon icon={faPlus} className="text-2xl pt-1" />
        </div>
        <h5 className="text-xl font-light text-neutral-300/60">Guests</h5>
      </div>
      <div className="border-r-3 border-r-neutral-300/30 pr-20 text-center items-center ">
        <div className="flex items-center text-center">
          <CountUp
            from={0}
            to={98}
            mode="count"
            easing="easeOut"
            format="standard"
            separator=","
            direction="up"
            duration={1}
            delay={0}
            trigger="view"
            className="count-up-text "
          />
          <FontAwesomeIcon icon={faPercentage} className="text-2xl pt-1" />
        </div>
        <h5 className="text-xl font-light text-neutral-300/60">Rating</h5>
      </div>
      <div className="">
        <CountUp
          from={0}
          to={4}
          mode="count"
          easing="easeOut"
          format="standard"
          separator=","
          direction="up"
          duration={1}
          delay={0}
          trigger="view"
          className="count-up-text px-2"
        />
        <h5 className="text-xl font-light text-neutral-300/60">Rooms</h5>
      </div>
    </div>
  );
}

export default Numbers;

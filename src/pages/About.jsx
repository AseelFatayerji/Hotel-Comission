import { faGolfBall, faWifi } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

function About() {
  return (
    <div className="flex justify-evenly px-10 pt-50 pb-45">
      <div className="relative w-[90%]">
        <img src="https://ik.imagekit.io/sas2seqly/LopInn/Boat%203.HEIC" className="absolute top-10 left-5 rounded-2xl aspect-3/4 w-80"/>
        <img src="https://ik.imagekit.io/sas2seqly/LopInn/Guides.HEIC" className="absolute -bottom-10 right-15 rounded-2xl aspect-3/4 w-60"/>
      </div>
      <div lassName="w-[10%]">
        <h4 className="text-[#357a1e] text-lg pt-5 Poppins font-semibold">OUR STORY</h4>
        <h1 className="text-6xl text-pretty py-5">
          A Family-Run Inn With Heart and Soul
        </h1>
        <h3 className="text-neutral-400 w-[70%] text-xl">
          Nestled amid serene landscapes, Land of Peace Inn has been welcoming
          famlies for 4 years. We believe every guest deserves a geniune,
          hreatfelt experience.
        </h3>
        <div className="flex py-10 justify-between w-[80%]">
          <div className="flex flex-col gap-4 Poppins">
            <div className="flex gap-3 text-2xl text-center items-center">
              <FontAwesomeIcon
                icon={faWifi}
                className="px-2 py-3 rounded-full bg-[#a9eb9344] text-[#357a1e]"
              />
              Free Wifi
            </div>
            <div className="flex gap-3 text-2xl text-center items-center">
              <FontAwesomeIcon
                icon={faGolfBall}
                className="px-2 py-3 rounded-full bg-[#a9eb9344] text-[#357a1e]"
              />
              Golf Course
            </div>
            <div className="flex gap-3 text-2xl text-center items-center">
              <FontAwesomeIcon
                icon={faWifi}
                className="px-2 py-3 rounded-full bg-[#a9eb9344] text-[#357a1e]"
              />
              Free Wifi
            </div>
          </div>
          <div className="flex flex-col gap-4 Poppins">
            <div className="flex gap-3 text-2xl text-center items-center">
              <FontAwesomeIcon
                icon={faWifi}
                className="px-2 py-3 rounded-full bg-[#a9eb9344] text-[#357a1e]"
              />
              Free Wifi
            </div>
            <div className="flex gap-3 text-2xl text-center items-center">
              <FontAwesomeIcon
                icon={faGolfBall}
                className="px-2 py-3 rounded-full bg-[#a9eb9344] text-[#357a1e]"
              />
              Golf Course
            </div>
            <div className="flex gap-3 text-2xl text-center items-center">
              <FontAwesomeIcon
                icon={faWifi}
                className="px-2 py-3 rounded-full bg-[#a9eb9344] text-[#357a1e]"
              />
              Free Wifi
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;

import {
  faBathtub,
  faBroom,
  faGolfBall,
  faLock,
  faMugHot,
  faPumpSoap,
  faSnowflake,
  faTv,
  faWifi,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

function About() {
  const amenities_1 = [
    { icon: faWifi, label: "Free Wi-Fi" },
    { icon: faTv, label: "Smart TV" },
    { icon: faSnowflake, label: "Air Conditioner" },
    { icon: faPumpSoap, label: "Premium Toiletries" },
  ];
  const amenities_2 = [
    { icon: faMugHot, label: "Coffee & Coffee Maker" },
    { icon: faLock, label: "Electronic Safe" },
    { icon: faBathtub, label: "Private Bathroom" },
    { icon: faBroom, label: "Daily Housekeeping" },
  ];
  return (
    <div className="flex justify-evenly px-10 py-50">
      <div className="relative w-[60%] mb-20">
        <img
          src="https://ik.imagekit.io/sas2seqly/LopInn/Boat%203.HEIC"
          className="absolute top-10 left-5 rounded-2xl aspect-3/4 w-80"
        />
        <img
          src="https://ik.imagekit.io/sas2seqly/LopInn/Guides.HEIC"
          className="absolute -bottom-50 right-35 rounded-2xl aspect-3/4 w-60"
        />
      </div>
      <div className="w-[40%]">
        <h4 className="text-[#357a1e] text-lg pt-5 Poppins font-semibold">
          OUR STORY
        </h4>
        <h1 className="text-6xl text-pretty py-5">
          A Family-Run Inn With Heart and Soul
        </h1>
        <h3 className="text-neutral-400 w-[70%] text-xl">
          Nestled amid serene landscapes, Land of Peace Inn has been welcoming
          famlies for 4 years. We believe every guest deserves a geniune,
          hreatfelt experience.
        </h3>
        <div className="flex py-10 justify-between ">
          <div className="flex flex-col gap-4 Poppins">
            {amenities_1.map((item) => (
              <div className="flex gap-3 text-xl text-center items-center">
                <FontAwesomeIcon
                  icon={item.icon}
                  className="px-2 py-3 rounded-full bg-[#a9eb9344] text-[#357a1e]"
                />
                {item.label}
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-4 Poppins">
            {amenities_2.map((item) => {
              return (
                <div className="flex gap-3 text-xl text-center items-center">
                  <FontAwesomeIcon
                    icon={item.icon}
                    className="px-2 py-3 rounded-full bg-[#a9eb9344] text-[#357a1e]"
                  />
                  {item.label}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;

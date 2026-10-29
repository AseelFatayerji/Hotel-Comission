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

import FadeIn from "../components/FadeIn";

function About() {
  const amenities_1 = [
    { icon: faWifi, label: "Free Wi-Fi" },
    { icon: faTv, label: "Smart TV" },
    { icon: faSnowflake, label: "Air Conditioner" },
    { icon: faPumpSoap, label: "Toiletries" },
  ];
  const amenities_2 = [
    { icon: faMugHot, label: "Coffee & Coffee Maker" },
    { icon: faLock, label: "Electronic Safe" },
    { icon: faBathtub, label: "Private Bathroom" },
    {
      svg: (
        <svg
          fill="#357a1e"
          width="1.25rem"
          height="1.25rem"
          viewBox="0 0 50 50"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
        >
          <path d="M10 0C8.347656 0 7 1.347656 7 3L7 18L43 18L43 3C43 1.347656 41.652344 0 40 0 Z M 14 6C14.550781 6 15 6.449219 15 7L15 14C15 14.550781 14.550781 15 14 15C13.449219 15 13 14.550781 13 14L13 7C13 6.449219 13.449219 6 14 6 Z M 7 20L7 44C7 45.652344 8.347656 47 10 47L10 48C10 49.101563 10.898438 50 12 50L15 50C16.101563 50 17 49.101563 17 48L17 47L33 47L33 48C33 49.101563 33.898438 50 35 50L38 50C39.101563 50 40 49.101563 40 48L40 47C41.652344 47 43 45.652344 43 44L43 20 Z M 14 23C14.550781 23 15 23.449219 15 24L15 31C15 31.554688 14.550781 32 14 32C13.449219 32 13 31.554688 13 31L13 24C13 23.449219 13.449219 23 14 23Z" />
        </svg>
      ),
      label: "Mini Fridge",
    },
  ];
  return (
    <div className="flex justify-evenly px-10 py-40">
      <div className="relative w-[60%]">
        <FadeIn className="absolute top-10 left-5">
          <img
            src="https://ik.imagekit.io/sas2seqly/LopInn/Boat%203.HEIC"
            className="rounded-2xl aspect-3/3 w-90"
          />
        </FadeIn>
        <FadeIn delay={200} className="absolute bottom-10 right-35">
          <img
            src="https://ik.imagekit.io/sas2seqly/LopInn/Guides.HEIC"
            className="rounded-2xl aspect-3/3 w-70"
          />
        </FadeIn>
      </div>
      <div className="w-[40%]">
        <FadeIn>
          <h4 className="text-[#357a1e] text-lg pt-5 Poppins font-semibold">
            OUR STORY
          </h4>
        </FadeIn>
        <FadeIn delay={100}>
          <h1 className="text-6xl text-pretty py-5">
            A Family-Run Inn With Heart and Soul
          </h1>
        </FadeIn>
        <FadeIn delay={200}>
          <h3 className="text-neutral-400 w-[70%] text-xl">
            Nestled amid serene landscapes, Land of Peace Inn has been welcoming
            famlies for 4 years. We believe every guest deserves a geniune,
            hreatfelt experience.
          </h3>
        </FadeIn>
        <div className="flex py-10 justify-between ">
          <FadeIn delay={300}>
            <div className="flex flex-col gap-4 Poppins">
              {amenities_1.map((item) => (
                <div
                  key={item.label}
                  className="flex gap-3 text-xl text-center items-center"
                >
                  <FontAwesomeIcon
                    icon={item.icon}
                    className="px-2 py-3 rounded-full bg-[#a9eb9344] text-[#357a1e]"
                  />
                  {item.label}
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={400}>
            <div className="flex flex-col gap-4 Poppins">
              {amenities_2.map((item) => {
                return (
                  <div
                    key={item.label}
                    className="flex gap-3 text-xl text-center items-center"
                  >
                    {item.icon ? (
                      <FontAwesomeIcon
                        icon={item.icon}
                        className="px-2 py-3 rounded-full bg-[#a9eb9344] text-[#357a1e]"
                      />
                    ) : (
                      <div className="px-2 py-3 rounded-full bg-[#a9eb9344] text-[#357a1e]">
                        {item.svg}
                      </div>
                    )}
                    {item.label}
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}

export default About;
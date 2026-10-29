import {
  faArrowRight,
  faWifi,
  faTv,
  faSnowflake,
  faPumpSoap,
  faMugHot,
  faLock,
  faBathtub,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigate } from "react-router-dom";
import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";

import { useAvailability } from "../components/AvailabilityCheck";
import { fetchRooms } from "../Redux/Reducer";
import Loadings from "../components/interactive/Loadings";

const amenities = [
  { icon: faWifi, label: "Free High-Speed Wi-Fi" },
  { icon: faTv, label: "Smart TV" },
  { icon: faSnowflake, label: "Air Conditioner" },
  { icon: faPumpSoap, label: "Toiletries" },
  { icon: faMugHot, label: "Coffee & Coffee maker" },
  { icon: faLock, label: "Electronic Safe" },
  { icon: faBathtub, label: "Private Bathroom" },
  {
    svg: (
      <svg
        fill="#7BC24A"
        width="0.875rem"
        height="0.875rem"
        viewBox="0 0 50 50"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <path d="M10 0C8.347656 0 7 1.347656 7 3L7 18L43 18L43 3C43 1.347656 41.652344 0 40 0 Z M 14 6C14.550781 6 15 6.449219 15 7L15 14C15 14.550781 14.550781 15 14 15C13.449219 15 13 14.550781 13 14L13 7C13 6.449219 13.449219 6 14 6 Z M 7 20L7 44C7 45.652344 8.347656 47 10 47L10 48C10 49.101563 10.898438 50 12 50L15 50C16.101563 50 17 49.101563 17 48L17 47L33 47L33 48C33 49.101563 33.898438 50 35 50L38 50C39.101563 50 40 49.101563 40 48L40 47C41.652344 47 43 45.652344 43 44L43 20 Z M 14 23C14.550781 23 15 23.449219 15 24L15 31C15 31.554688 14.550781 32 14 32C13.449219 32 13 31.554688 13 31L13 24C13 23.449219 13.449219 23 14 23Z" />
      </svg>
    ),
    label: "Mini Fridge",
  },
];

function RoomRow({ room, reverse, availableQty }) {
  const navigate = useNavigate();
  const effectiveQty = availableQty?.[room.id] ?? room.Quantity;
  const isAvailable = effectiveQty > 0;
  const go = () => isAvailable && navigate(`/Room/${room.id}`);

  return (
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10">
      <img
        src={room.img}
        alt={room.id}
        className={`h-64 w-full rounded-2xl object-cover md:h-72 ${
          reverse ? "md:order-2" : ""
        }`}
      />
      <div className={reverse ? "md:order-1" : ""}>
        <div className="mb-3 flex items-center gap-3 text-xs text-neutral-500">
          <span className="rounded-full Poppins bg-[#f5e92a] px-3 py-1 font-medium text-neutral-800">
            From ${room.Price}/night
          </span>
        </div>
        <h3 className="mb-3 font-['PT_Serif'] text-3xl font-bold text-neutral-800">
          {room.id}
        </h3>
        {room.Disc && (
          <p className="mb-4 max-w-sm text-sm leading-relaxed text-neutral-500">
            {room.Disc}
          </p>
        )}
        <div className="mb-6 flex flex-wrap gap-2">
          {room.Features?.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[#efede4] px-3 py-1 text-xs text-neutral-500"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={go}
            disabled={!isAvailable}
            className="flex items-center gap-2 rounded-full bg-[#1f6f85] px-6 py-2.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Book This Room
            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
          </button>
          <button
            onClick={go}
            className="rounded-full border border-neutral-200 bg-white px-6 py-2.5 text-sm text-neutral-700"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Rooms() {
  const dispatch = useDispatch();
  const { rooms, status, error, unsubscribe, checkin, checkout } = useSelector(
    (state) => state.rooms,
  );

  useEffect(() => {
    dispatch(fetchRooms());
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [dispatch]);

  const availableQty = useAvailability(checkin, checkout, rooms);

  const availableRooms = useMemo(
    () => rooms.filter((room) => room.Available === true),
    [rooms],
  );

  if (status === "loading") return <Loadings />;
  if (status === "failed") return <p>Error: {error}</p>;

  return (
    <div className="w-screen font-['DM_Sans']">
      <header className="bg-[#1f6f85] px-6 py-24 text-center">
        <p className="mb-2 text-sm text-bold Poppins uppercase tracking-widest Poppins text-[#7BC24A]">
          Accommodations
        </p>
        <h1 className="mb-3 font-['PT_Serif'] text-5xl font-bold text-white">
          Rooms Crafted for Every Family
        </h1>
        <p className="mx-auto max-w-md text-sm leading-relaxed Poppins text-white/70">
          Each room is thoughtfully designed to offer comfort, warmth, and a
          sense of peaceful belonging.
        </p>
      </header>

      <section className="bg-[#faf9f4] px-6 py-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-16">
          {availableRooms.map((room, i) => (
            <RoomRow
              key={room.id}
              room={room}
              reverse={i % 2 === 1}
              availableQty={availableQty}
            />
          ))}
        </div>
      </section>

      <section className="bg-[#ebe8dc] px-6 py-14 text-center">
        <p className="mb-2 text-sm uppercase tracking-widest Poppins text-bold text-[#7BC24A]">
          All Rooms Include
        </p>
        <h2 className="mb-3 font-['PT_Serif'] text-3xl font-bold text-neutral-800">
          Standard Amenities for Every Guest
        </h2>
        <p className="mx-auto mb-10 max-w-md text-sm leading-relaxed text-neutral-500">
          No matter which room you choose, every stay includes these thoughtful
          comforts.
        </p>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
          {amenities.map(({ icon, label, svg }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl bg-white px-4 py-4 text-left shadow-sm"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eaf5e0] text-[#7BC24A]">
                {icon ? (
                  <FontAwesomeIcon icon={icon} className="text-sm" />
                ) : (
                  svg
                )}
              </span>
              <span className="text-sm text-neutral-700">{label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

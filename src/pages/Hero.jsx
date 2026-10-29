import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchRooms, setDates } from "../Redux/Reducer";
import { useAvailability } from "../components/AvailabilityCheck";
import Loadings from "../components/interactive/Loadings";
import Socails from "../components/interactive/Socails";

/* Small inline icons (no extra dependency) */
const Icon = ({ children }) => (
  <svg
    viewBox="0 0 24 24"
    className="w-4 h-4 shrink-0 text-[#4a9a3a]"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const CalendarIcon = () => (
  <Icon>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </Icon>
);
const GuestsIcon = () => (
  <Icon>
    <circle cx="9" cy="8" r="3" />
    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    <path d="M16 5a3 3 0 0 1 0 6M18 14c1.8.7 3 2.5 3 4.5" />
  </Icon>
);
const BedIcon = () => (
  <Icon>
    <path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" />
    <circle cx="7" cy="11" r="1.5" />
  </Icon>
);

/* One search-bar field: icon + small label + underlined control */
const Field = ({ icon, label, children, className = "" }) => (
  <div className={`flex flex-col gap-1 min-w-0 ${className}`}>
    <span className="text-[11px] tracking-wide uppercase text-gray-500 font-medium">
      {label}
    </span>
    <div className="flex items-center gap-2 border-b border-gray-200 pb-1 focus-within:border-[#1f6f8b] transition-colors">
      {icon}
      {children}
    </div>
  </div>
);

function Hero({ isMobile }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { rooms, status, error, unsubscribe } = useSelector(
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

  const [name, setName] = useState("Double Suite");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState(0);

  const availableQty = useAvailability(checkin, checkout, rooms);

  const availableRooms = useMemo(() => {
    return rooms.filter((room) => room.Available === true);
  }, [rooms]);

  const handleClick = () => {
    navigate(`/Room/${name}`, {
      state: {
        checkin,
        checkout,
        guests,
        availableQty,
      },
    });
  };

  if (status === "loading") return <Loadings />;
  if (status === "failed") return <p>Error: {error}</p>;

  const controlClass =
    "w-full bg-transparent text-sm text-gray-800 outline-none min-w-0";

  return (
    <div id="Hero" className="backgrounds relative">
      <div
        className={`bg-black/25 w-screen px-6 flex flex-col items-center justify-center text-center shadow-2xl ${
          isMobile ? "min-h-155 pt-28 pb-44" : "min-h-170 pt-24 pb-24"
        }`}
      >
        <div
          className={`flex flex-col items-center justify-center text-white text-pretty font-serif font-bold ${
            isMobile ? "w-full text-4xl" : "w-[60%] text-6xl leading-tight"
          }`}
        >
          <div className="flex items-center justify-center gap-3 w-full font-sans  font-medium text-[#fcc141] text-xs tracking-widest pb-5">
            <hr className="border-t-2 w-8 border-[#fcc141] " />
            WELCOME TO LAND OF PEACE INN
            <hr className="border-t-2 w-8 border-[#fcc141]" />
          </div>
          Where comfort meets rest & productivity
          <p
            className={`font-sans font-light text-white/80 max-w-xl pt-6 ${
              isMobile ? "text-sm" : "text-lg"
            }`}
          >
            Quiet suites minutes from the airport. Fast WIFI, real beds and a
            gorgeous garden view.
          </p>
        </div>
        <div className="flex gap-4 text-white">
          <Socails/>
        </div>
      </div>

      {/* Floating search bar */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-1/2 z-10 bg-white shadow-2xl Poppins ${
          isMobile
            ? "w-[92%] rounded-2xl p-5 grid grid-cols-2 gap-x-4 gap-y-5"
            : "w-[min(92%,1000px)] rounded-4xl px-8 py-5 flex items-end gap-6"
        }`}
      >
        <Field
          label="Check In"
          icon={<CalendarIcon />}
          className={isMobile ? "" : "flex-1"}
        >
          <input
            type="datetime-local"
            className={controlClass}
            aria-label="Check in date"
            onChange={(e) => {
              setCheckin(e.target.value);
              dispatch(setDates({ checkin: e.target.value, checkout }));
            }}
          />
        </Field>

        <Field
          label="Check Out"
          icon={<CalendarIcon />}
          className={isMobile ? "" : "flex-1"}
        >
          <input
            type="datetime-local"
            className={controlClass}
            aria-label="Check out date"
            onChange={(e) => {
              setCheckout(e.target.value);
              dispatch(setDates({ checkin, checkout: e.target.value }));
            }}
          />
        </Field>

        <Field
          label="Room"
          icon={<BedIcon />}
          className={isMobile ? "" : "flex-1"}
        >
          <select
            className={controlClass}
            onChange={(e) => setName(e.target.value)}
            aria-label="Select room type"
          >
            {rooms
              .filter((room) => room.Available === true)
              .map((room) => {
                const qty = availableQty[room.id] ?? room.Quantity;
                const soldOut = qty === 0;
                return (
                  <option
                    key={room.id}
                    value={room.id}
                    disabled={soldOut}
                    style={{
                      color: soldOut ? "#9ca3af" : "inherit",
                      fontStyle: soldOut ? "italic" : "normal",
                    }}
                  >
                    {soldOut ? `${room.id} — Sold Out` : room.id}
                  </option>
                );
              })}
          </select>
        </Field>

        <Field
          label="Guests"
          icon={<GuestsIcon />}
          className={isMobile ? "" : "w-28"}
        >
          <input
            type="number"
            min={1}
            max={rooms.find((r) => r.id === name)?.Guests || 1}
            defaultValue={guests || 1}
            className={controlClass}
            aria-label="Number of guests"
            onChange={(e) => setGuests(Number(e.target.value))}
          />
        </Field>

        <button
          className={`rounded-full bg-[#185a72] hover:bg-[#1f6f85] text-white font-medium text-sm transition-colors py-3.5 px-7 whitespace-nowrap ${
            isMobile ? "col-span-2 w-full" : "w-fit"
          }`}
          onClick={handleClick}
          aria-label="book now button"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}

export default Hero;

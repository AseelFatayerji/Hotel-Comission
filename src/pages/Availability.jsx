import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  faArrowRight,
  faBed,
  faCalendar,
  faChevronLeft,
  faChevronRight,
  faCircleCheck,
  faCircleXmark,
  faUserGroup,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { useAvailability } from "../components/AvailabilityCheck";
import { fetchRooms } from "../Redux/Reducer";
import Loadings from "../components/interactive/Loadings";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const toISO = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
const fromISO = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const fmtShort = (s) =>
  fromISO(s).toLocaleDateString("en-US", { month: "short", day: "numeric" });
const fmtFull = (s) =>
  fromISO(s).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

function Calendar({ checkin, checkout, onPick }) {
  const [view, setView] = useState(() => {
    const base = checkin ? fromISO(checkin) : new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const first = view.getDay();
  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells = [
    ...Array(first).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const shift = (n) =>
    setView(new Date(view.getFullYear(), view.getMonth() + n, 1));

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <button
          onClick={() => shift(-1)}
          aria-label="Previous month"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eceadf] text-xs"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        <span className="font-['PT_Serif'] text-sm font-bold">
          {view.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </span>
        <button
          onClick={() => shift(1)}
          aria-label="Next month"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eceadf] text-xs"
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-y-1.5 text-center text-xs">
        {WEEKDAYS.map((d) => (
          <span key={d} className="pb-2 text-[11px] text-neutral-400">
            {d}
          </span>
        ))}
        {cells.map((day, i) => {
          if (!day) return <span key={`e${i}`} />;
          const date = new Date(view.getFullYear(), view.getMonth(), day);
          const iso = toISO(date);
          const past = date < today;
          const selected =
            checkin &&
            (iso === checkin ||
              (checkout && iso >= checkin && iso <= checkout));

          let cls = "text-neutral-700 hover:bg-neutral-100";
          if (past) cls = "bg-[#f9d9dc] text-[#c9565f] line-through cursor-not-allowed";
          if (selected) cls = "bg-[#7BC24A] font-semibold text-white";

          return (
            <button
              key={iso}
              disabled={past}
              onClick={() => onPick(iso)}
              className={`mx-auto h-7 w-7 rounded-md ${cls}`}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col gap-1.5 border-t border-neutral-200 pt-3 text-[11px] text-neutral-500">
        <span className="flex items-center gap-2">
          <i className="h-2 w-2 rounded-full bg-[#7BC24A]" /> Your Selection
        </span>
        <span className="flex items-center gap-2">
          <i className="h-2 w-2 rounded-full bg-[#f4b8bd]" /> Unavailable
        </span>
      </div>
    </div>
  );
}

function RoomResult({ room, isAvailable }) {
  const navigate = useNavigate();
  const go = () => isAvailable && navigate(`/Room/${room.id}`);

  return (
    <div className="flex overflow-hidden rounded-2xl border border-neutral-200 bg-white">
      <img
        src={room.img}
        alt={room.id}
        className={`h-28 w-36 shrink-0 object-cover ${isAvailable ? "" : "grayscale"}`}
      />
      <div
        className={`flex flex-1 items-center justify-between gap-4 px-5 py-3 ${
          isAvailable ? "" : "opacity-60"
        }`}
      >
        <div>
          <h3 className="font-['PT_Serif'] text-base font-bold text-neutral-800">
            {room.id}
          </h3>
          <p className="mb-3 text-[11px] text-neutral-500">
            {[room.Bed, room.Size && `${room.Size} m²`].filter(Boolean).join("  ·  ")}
          </p>
          {isAvailable ? (
            <span className="flex items-center gap-1.5 text-[11px] text-[#5aa832]">
              <FontAwesomeIcon icon={faCircleCheck} />
              Available for your dates
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-[11px] text-[#c9565f]">
              <FontAwesomeIcon icon={faCircleXmark} />
              Not available for selected dates
            </span>
          )}
        </div>
        <div className="flex flex-col items-end">
          <span className="font-['PT_Serif'] text-xl font-bold text-[#1f6f85]">
            ${room.Price}
          </span>
          <span className="mb-3 text-[10px] text-neutral-500">per night</span>
          <button
            onClick={go}
            disabled={!isAvailable}
            className={`rounded-full px-6 py-2 text-xs font-medium ${
              isAvailable
                ? "bg-[#1f6f85] text-white"
                : "cursor-not-allowed bg-[#eceadf] text-neutral-400"
            }`}
          >
            {isAvailable ? "Reserve" : "Unavailable"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Availability() {
  const dispatch = useDispatch();
  const {
    rooms,
    status,
    error,
    unsubscribe,
    checkin: storedIn,
    checkout: storedOut,
  } = useSelector((state) => state.rooms);

  useEffect(() => {
    dispatch(fetchRooms());
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [dispatch]);

  const [checkin, setCheckin] = useState(storedIn || "");
  const [checkout, setCheckout] = useState(storedOut || "");
  const [guests, setGuests] = useState(2);
  const [roomType, setRoomType] = useState("Any");
  const resultsRef = useRef(null);

  const availableQty = useAvailability(checkin, checkout, rooms);

  const availableRooms = useMemo(
    () => rooms.filter((room) => room.Available === true),
    [rooms],
  );
  const visibleRooms = useMemo(
    () =>
      roomType === "Any"
        ? availableRooms
        : availableRooms.filter((r) => r.id === roomType),
    [availableRooms, roomType],
  );

  const pickDate = (iso) => {
    if (!checkin || checkout) {
      setCheckin(iso);
      setCheckout("");
    } else if (iso > checkin) {
      setCheckout(iso);
    } else {
      setCheckin(iso);
    }
  };

  const nights =
    checkin && checkout
      ? Math.round((fromISO(checkout) - fromISO(checkin)) / 86400000)
      : null;

  if (status === "loading") return <Loadings />;
  if (status === "failed") return <p>Error: {error}</p>;

  const field = "flex flex-col gap-1 px-5 first:pl-0";
  const label = "text-[10px] uppercase text-neutral-500";
  const input =
    "w-full bg-transparent text-xs text-neutral-700 outline-none";

  return (
    <div className="w-screen bg-[#faf9f4] font-['DM_Sans']">
      <header className="bg-[#1f6f85] px-6 py-16 text-center">
        <p className="mb-2 text-[11px] uppercase tracking-widest text-[#7BC24A]">
          Plan Your Visit
        </p>
        <h1 className="mb-3 font-['PT_Serif'] text-4xl font-bold text-white">
          Check Availability
        </h1>
        <p className="text-sm text-white/70">
          Select your dates and find the perfect room for your family getaway.
        </p>
      </header>

      <div className="mx-auto -mt-0 max-w-4xl px-6 pt-5">
        <div className="flex flex-wrap items-center gap-y-4 rounded-full bg-white px-8 py-4 shadow-md">
          <label className={`${field} flex-1`}>
            <span className={label}>Check In</span>
            <span className="flex items-center gap-2">
              <FontAwesomeIcon icon={faCalendar} className="text-xs text-[#7BC24A]" />
              <input
                type="date"
                value={checkin}
                onChange={(e) => {
                  setCheckin(e.target.value);
                  if (checkout && e.target.value >= checkout) setCheckout("");
                }}
                className={input}
              />
            </span>
          </label>
          <label className={`${field} flex-1 border-l border-neutral-200`}>
            <span className={label}>Check Out</span>
            <span className="flex items-center gap-2">
              <FontAwesomeIcon icon={faCalendar} className="text-xs text-[#7BC24A]" />
              <input
                type="date"
                value={checkout}
                min={checkin || undefined}
                onChange={(e) => setCheckout(e.target.value)}
                className={input}
              />
            </span>
          </label>
          <label className={`${field} flex-1 border-l border-neutral-200`}>
            <span className={label}>Guests</span>
            <span className="flex items-center gap-2">
              <FontAwesomeIcon icon={faUserGroup} className="text-xs text-[#7BC24A]" />
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className={input}
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </span>
          </label>
          <label className={`${field} flex-1 border-l border-neutral-200`}>
            <span className={label}>Room Type</span>
            <span className="flex items-center gap-2">
              <FontAwesomeIcon icon={faBed} className="text-xs text-[#7BC24A]" />
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className={input}
              >
                <option value="Any">Any</option>
                {availableRooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.id}
                  </option>
                ))}
              </select>
            </span>
          </label>
          <button
            onClick={() =>
              resultsRef.current?.scrollIntoView({ behavior: "smooth" })
            }
            className="ml-2 flex items-center gap-2 rounded-full bg-[#1f6f85] px-6 py-3 text-xs font-medium text-white"
          >
            Check Availability
            <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 px-6 py-12 md:grid-cols-[250px_1fr]">
        <aside className="flex flex-col gap-4">
          <Calendar checkin={checkin} checkout={checkout} onPick={pickDate} />
          <div className="rounded-2xl bg-[#e9f2dd] p-5 text-xs">
            <h4 className="mb-3 font-bold text-neutral-800">Your Selection</h4>
            <dl className="flex flex-col gap-1.5 text-neutral-500">
              <div className="flex justify-between">
                <dt>Check-in</dt>
                <dd className="font-medium text-neutral-800">
                  {checkin && fmtFull(checkin)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>Check-out</dt>
                <dd className="font-medium text-neutral-800">
                  {checkout && fmtFull(checkout)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>Nights</dt>
                <dd className="font-medium text-neutral-800">
                  {nights !== null && `${nights} ${nights === 1 ? "night" : "nights"}`}
                </dd>
              </div>
            </dl>
          </div>
        </aside>

        <main ref={resultsRef}>
          <p className="mb-1 text-[11px] uppercase tracking-widest text-[#7BC24A]">
            Available Rooms
          </p>
          <h2 className="mb-5 font-['PT_Serif'] text-2xl font-bold text-neutral-800">
            {checkin && checkout
              ? `Rooms for ${fmtShort(checkin)} – ${fromISO(checkout).getDate()}`
              : "Rooms"}
          </h2>
          <div className="flex flex-col gap-4">
            {visibleRooms.map((room) => {
              const qty = availableQty?.[room.id] ?? room.Quantity;
              return (
                <RoomResult key={room.id} room={room} isAvailable={qty > 0} />
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
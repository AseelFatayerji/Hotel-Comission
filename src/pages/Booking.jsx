import { useLocation, useParams } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBath,
  faBed,
  faPhone,
  faUser,
  faEnvelope,
  faRuler,
  faStar,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { faFlag } from "@fortawesome/free-regular-svg-icons";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchRooms } from "../Redux/Reducer";
import gallery from "../data/gallery.json"; 

import Navbar from "../components/Navbar";
import Footer from "./Footer";
import PayementPopup from "../components/PayementPopup";

const isIK = (src) => src?.includes("ik.imagekit.io");
const big = (src) => (isIK(src) ? `${src}?tr=w-1400,f-auto` : src);
const small = (src) => (isIK(src) ? `${src}?tr=w-200,f-auto` : src);


const findRoomImages = (roomName) => {
  const exact = gallery.find((c) => c.title === roomName);
  const first = roomName.split(" ")[0].toLowerCase();
  const loose = gallery.find((c) => c.title.toLowerCase() === first);
  return (exact || loose)?.images ?? [];
};

function Carousel({ images, children }) {
  const [i, setI] = useState(0);
  const n = images.length;
  const go = (d) => setI((v) => (v + d + n) % n);
  const btn =
    "absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-2xl text-white backdrop-blur hover:bg-white/40";

  return (
    <div>
      <div className="relative aspect-4/3 w-150 overflow-hidden rounded-3xl bg-neutral-200">
        {n > 0 && (
          <img
            key={images[i].src}
            src={big(images[i].src)}
            alt={images[i].alt}
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
        {n > 1 && (
          <>
            <button className={`${btn} left-3`} onClick={() => go(-1)} aria-label="Previous image">
              ‹
            </button>
            <button className={`${btn} right-3`} onClick={() => go(1)} aria-label="Next image">
              ›
            </button>
            <div className="absolute bottom-4 right-5 flex gap-1.5">
              {images.map((_, d) => (
                <button
                  key={d}
                  onClick={() => setI(d)}
                  aria-label={`Image ${d + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    d === i ? "w-5 bg-[#7BC24A]" : "w-2 bg-white/60"
                  }`}
                />
              ))}
            </div>
          </>
        )}
        <div className="absolute bottom-0 left-0 p-6 text-white">{children}</div>
      </div>

      {n > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map(({ src, alt }, d) => (
            <button
              key={src}
              onClick={() => setI(d)}
              className={`h-16 w-15 shrink-0 overflow-hidden rounded-xl border-2 ${
                d === i ? "border-[#1f6f85]" : "border-transparent opacity-70"
              }`}
            >
              <img src={small(src)} alt={alt} loading="lazy" className="aspect-2/2  object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const pill =
  "flex items-center gap-3 rounded-full border border-[#e4e8d8] bg-[#f6f8ef] px-4 py-2.5 focus-within:border-[#1f6f85]";
const pillInput = "w-full bg-transparent text-sm text-neutral-700 outline-none placeholder:text-neutral-400";
const labelCls = "mb-1 block text-[11px] text-neutral-700";
const pillIcon = "text-xs text-[#7BC24A]";

function Booking() {
  const location = useLocation();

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

  const { room_name: rawRoomName } = useParams();
  const room_name = decodeURIComponent(rawRoomName || "");
  const { checkin, checkout, guests: initialGuests } = location.state || {};

  const { img, Price, Disc, Size, Baths, Beds, Guests, Req } =
    rooms.find((room) => room.id === room_name) || {};

  const [bookingName, SetName] = useState("");
  const [bookingEmail, SetEmail] = useState("");
  const [bookingNumber, SetPhone] = useState("");
  const [bookingDateIn, setCheckIn] = useState(checkin || "");
  const [bookingDateOut, setCheckOut] = useState(checkout || "");

  const [bookingGuests, setBookingGuests] = useState(initialGuests || 1);
  const [bookingCountry, setBookingCountry] = useState("");
  const [guestError, setGuestError] = useState("");

  const [submitting, setSubmitting] = useState(false);

  const [popupStatus, setPopupStatus] = useState(null);

  const extraGuestFee = useMemo(() => {
    const baseGuests = 2;
    const extra = Math.max(0, bookingGuests - baseGuests);
    return extra * 10;
  }, [bookingGuests]);

  const nights = useMemo(() => {
    if (!bookingDateIn || !bookingDateOut) return 1;
    const start = new Date(bookingDateIn);
    const end = new Date(bookingDateOut);
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [bookingDateIn, bookingDateOut]);

  const totalPrice = useMemo(() => {
    return Price + extraGuestFee;
  }, [Price, extraGuestFee]);

  const images = useMemo(() => {
    const fromFolder = findRoomImages(room_name);
    if (fromFolder.length) return fromFolder;
    return img ? [{ src: img, alt: room_name }] : [];
  }, [room_name, img]);

  const handleGuestChange = (e) => {
    const value = Number(e.target.value);
    if (value > Guests) {
      setGuestError(`Max capacity is ${Guests} guests`);
      setBookingGuests(Guests);
    } else if (value < 1) {
      setBookingGuests(1);
      setGuestError("");
    } else {
      setBookingGuests(value);
      setGuestError("");
    }
  };

  const handleCountryChange = (e) => {
    setBookingCountry(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPopupStatus("loading");
  };

  const stats = [
    { icon: faUsers, label: "Guests", value: Guests },
    { icon: faBed, label: "Bedroom", value: Beds },
    { icon: faBath, label: "Bathroom", value: Baths },
    { icon: faRuler, label: "Area", value: Size !== undefined ? `${Size} m²` : "" },
  ];

  return (
    <>
      <Navbar />
      {status === "loading" ? (
        <div className="h-screen w-screen bg-[#faf9f4] px-5 pt-24 pb-5">
          Loading...
        </div>
      ) : (
        <div className="w-screen bg-[#faf9f4] font-['DM_Sans']">
          <header className="bg-[#1f6f85] px-6 pb-12 pt-32 text-center">
            <h1 className="mb-3 text-4xl font-bold text-white md:text-5xl">
              {room_name}
            </h1>
            <p className="text-sm text-white/75">
              <FontAwesomeIcon icon={faStar} className="mr-1 text-[#f5e92a]" />
              4.8 (100 reviews)
            </p>
          </header>

          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.15fr_1fr]">
            <div className="flex flex-col gap-6">
              <Carousel key={room_name} images={images}>
                <div className="flex flex-col text-4xl font-bold">
                  <span className="text-lg font-normal line-through Poppins opacity-60">
                    {extraGuestFee > 0 ? `$${Price}/Night` : ""}
                  </span>
                  ${totalPrice}/Night
                  {extraGuestFee > 0 && (
                    <span className="text-sm font-light">
                      Includes +${extraGuestFee} extra guest fee
                    </span>
                  )}
                </div>
              </Carousel>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {stats.map(({ icon, label, value }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-1 rounded-2xl border border-neutral-200 bg-white px-3 py-4 text-center"
                  >
                    <FontAwesomeIcon icon={icon} className="text-xl text-[#7BC24A]" />
                    <span className="text-xs text-neutral-500">{label}</span>
                    <b className="text-sm font-medium text-neutral-800">{value}</b>
                  </div>
                ))}
              </div>

              <div className="rounded-3xl border border-neutral-200 bg-white p-6">
                <h2 className="mb-2 text-xl font-bold text-neutral-800">
                  About this room
                </h2>
                <p className="text-sm leading-relaxed text-neutral-500">{Disc}</p>
                {Req && (
                  <p className="mt-5 border-t border-neutral-200 pt-5 text-center text-lg font-semibold text-red-600">
                    {Req}
                  </p>
                )}
              </div>
            </div>

            {Req == "" && (
              <form
                onSubmit={handleSubmit}
                className="flex h-fit flex-col gap-4 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm md:sticky md:top-24"
              >
                <h2 className="mb-1 text-2xl font-bold text-neutral-800">
                  Book Your Stay
                </h2>

                <label>
                  <span className={labelCls}>Name</span>
                  <div className={pill}>
                    <FontAwesomeIcon icon={faUser} className={pillIcon} />
                    <input
                      type="text"
                      placeholder="Enter Your Full Name"
                      className={pillInput}
                      onChange={(e) => SetName(e.target.value)}
                    />
                  </div>
                </label>

                <label>
                  <span className={labelCls}>Email</span>
                  <div className={pill}>
                    <FontAwesomeIcon icon={faEnvelope} className={pillIcon} />
                    <input
                      type="email"
                      placeholder="your-email@mail.com"
                      className={pillInput}
                      onChange={(e) => SetEmail(e.target.value)}
                    />
                  </div>
                </label>

                <label>
                  <span className={labelCls}>Phone Number</span>
                  <div className={pill}>
                    <FontAwesomeIcon icon={faPhone} className={pillIcon} />
                    <input
                      type="number"
                      placeholder="123456789"
                      className={pillInput}
                      onChange={(e) => SetPhone(e.target.value)}
                    />
                  </div>
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label>
                    <span className={labelCls}>Guests</span>
                    <div className={pill}>
                      <FontAwesomeIcon icon={faUsers} className={pillIcon} />
                      <input
                        type="number"
                        min={1}
                        max={Guests}
                        value={bookingGuests}
                        onChange={handleGuestChange}
                        className={pillInput}
                      />
                    </div>
                  </label>
                  <label>
                    <span className={labelCls}>Country</span>
                    <div className={pill}>
                      <FontAwesomeIcon icon={faFlag} className={pillIcon} />
                      <input
                        type="text"
                        value={bookingCountry}
                        onChange={handleCountryChange}
                        className={pillInput}
                      />
                    </div>
                  </label>
                </div>
                {guestError && (
                  <span className="-mt-2 text-sm text-red-500">{guestError}</span>
                )}
                {bookingGuests > 2 && (
                  <span className="-mt-2 text-sm text-orange-500">
                    +${extraGuestFee} extra guest fee applied
                  </span>
                )}

                <label>
                  <span className={labelCls}>
                    Check In - Arrival (Costa Rica) approximate
                  </span>
                  <div className={pill}>
                    <input
                      type="datetime-local"
                      value={bookingDateIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className={pillInput}
                    />
                  </div>
                </label>
                <label>
                  <span className={labelCls}>
                    Check Out - Departure (Costa Rica) approximate
                  </span>
                  <div className={pill}>
                    <input
                      type="datetime-local"
                      value={bookingDateOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className={pillInput}
                    />
                  </div>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 rounded-full bg-[#1f6f85] py-3 text-sm font-medium text-white disabled:opacity-50"
                >
                  Book Now
                </button>
              </form>
            )}
          </div>
        </div>
      )}
      {popupStatus === "loading" && (
        <PayementPopup
          status={popupStatus}
          onClose={() => setPopupStatus(null)}
          bookingData={{
            cost: Price,
            total: totalPrice * nights,
            email: bookingEmail,
            name: bookingName,
            phone: bookingNumber,
            roomType: room_name,
            checkIn: bookingDateIn,
            checkOut: bookingDateOut,
            country: bookingCountry,
            guests: bookingGuests,
          }}
        />
      )}
    </>
  );
}

export default Booking;
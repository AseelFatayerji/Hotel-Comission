import Testimonial_Card from "../components/Testimonial_Card";
import pfp from "../assets/dumby-data.jpg";
import { useEffect, useRef } from "react";

function Testimonials({ isMobile }) {
  const widgetRef = useRef(null);

  useEffect(() => {
    if (widgetRef.current) widgetRef.current.innerHTML = "";
    const script = document.createElement("script");
    script.src = "https://widgets.sociablekit.com/google-reviews/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);
  const tempData = [
    {
      rating: 4,
      name: "John Does",
      img: pfp,
      review:
        "DUMBY TEXT INSERT HERE Morem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. ",
    },
    {
      rating: 5,
      name: "John Does",
      img: pfp,
      review:
        "DUMBY TEXT INSERT HERE Morem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. ",
    },
    {
      rating: 3,
      name: "John Does",
      img: pfp,
      review:
        "DUMBY TEXT INSERT HERE Morem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. ",
    },
    {
      rating: 2.5,
      name: "John Does",
      img: pfp,
      review:
        "DUMBY TEXT INSERT HERE Morem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. ",
    },
    {
      rating: 3,
      name: "John Does",
      img: pfp,
      review:
        "DUMBY TEXT INSERT HERE Morem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. ",
    },
    {
      rating: 5,
      name: "John Does",
      img: pfp,
      review:
        "DUMBY TEXT INSERT HERE Morem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. ",
    },
    {
      rating: 4,
      name: "John Does",
      img: pfp,
      review:
        "DUMBY TEXT INSERT HERE Morem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. ",
    },
  ];
  return (
    <div className="w-screen bg-white mt-20 mb-10">
      <label
        className={`flex flex-col justify-center font-semibold ${
          isMobile
            ? " px-4 py-5 text-sm gap-1 sm:text-xl sm:gap-2"
            : "pb-5 pl-[10%] text-5xl gap-2"
        }`}
      >
        What Our Guests Say.
        <p className="text-lg text-[#357a1e] md:text-xl Poppins font-bold">
          Reviews
        </p>
      </label>
      <div className="flex p-2 justify-center">
        <div
          ref={widgetRef}
          className="sk-ww-google-reviews"
          data-embed-id="25725692"
        ></div>
      </div>
    </div>
  );
}

export default Testimonials;

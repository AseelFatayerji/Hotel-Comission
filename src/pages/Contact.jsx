import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faCircleQuestion,
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram
} from "@fortawesome/free-brands-svg-icons";

import ContactForm from "../components/Form";
import Map from "../components/Map";

const info = [
  {
    icon: faLocationDot,
    title: "Our Location",
    lines: [
      "Bosques de Doña Claudia Casa 23",
      "Heredia Province, Cariari, Costa Rica",
    ],
  },
  { icon: faPhone, title: "Phone", lines: ["+506 8439 4242", "Available 24/7"] },
  {
    icon: faEnvelope,
    title: "Email",
    lines: ["lopinncr@gmail.com", "We reply within 24 hours"],
  }
];

const socials = [
  { icon: faInstagram, href: "https://www.instagram.com/lopinncr/", label: "Instagram" },
  { icon: faFacebookF, href: "https://www.facebook.com/LOPInncr", label: "Facebook" }
];

const faqs = [
  {
    q: "What time is check-in and check-out?",
    a: "Check-in is at 3PM to 8pm and check-out is at 12pm. Extended Check-in or Check-out time without explanation will have an additional cost. ",
  },
  {
    q: "Do you allow pets?",
    a: "No, pets are not allowed.",
  },
  {
    q: "Is there an age limit for check-in?",
    a: "Yes, the minimum age for check-in is 18",
  },
  {
    q: "Do you offer airport transfers?",
    a: "Yes, but airport shuttle service has an additional cost of $23 with a minimum of 48h reservation beforehand.",
  },
   {
    q: "Do you offer parking?",
    a: "Yes, parking is available but not gaurenteed as the parking lot can  only fit 8 cars.",
  },
  {
    q: "Are all rooms ADA accessible?",
    a: "No, as the upper floors are only accessible by stairs.",
  },
];

export default function Contact() {
  return (
    <div id="Contact" className="w-screen font-['DM_Sans']">
      <header className="bg-[#1f6f85] px-6 py-24 text-center">
        <p className="mb-2 text-sm  uppercase tracking-widest text-[#7BC24A] Poppins">
          We'd Love to Hear From You
        </p>
        <h1 className="mb-3  text-4xl font-bold text-white">
          Get in Touch
        </h1>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-white/70">
          Have a question or need help planning your stay? Our friendly team is
          always happy to help.
        </p>
      </header>

      <section className="bg-[#faf9f4] px-6 py-14">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <p className="mb-2 text-[11px] uppercase tracking-widest text-[#7BC24A]">
              Reach Us
            </p>
            <h2 className="mb-3  text-2xl font-bold text-neutral-800">
              Always Here for You
            </h2>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-neutral-500">
              Whether you're planning a trip or have a question mid-stay, we're
              just a message or call away.
            </p>

            <div className="flex flex-col gap-3">
              {info.map(({ icon, title, lines }) => (
                <div
                  key={title}
                  className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eaf5e0] text-xs text-[#7BC24A]">
                    <FontAwesomeIcon icon={icon} />
                  </span>
                  <div className="text-sm leading-relaxed text-neutral-500">
                    <p className="font-bold text-neutral-800 text-lg">{title}</p>
                    {lines.map((l) => (
                      <p key={l}>{l}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="mb-3 mt-6 text-xs font-bold text-neutral-800 Poppins">
              Follow Us
            </p>
            <div className="flex gap-2">
              {socials.map(({ icon, href, label: name }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1f6f85] text-xs text-white"
                >
                  <FontAwesomeIcon icon={icon} />
                </a>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>

        <div className="mx-auto mt-12 h-64 max-w-5xl overflow-hidden rounded-3xl md:h-72">
          <Map />
        </div>
      </section>

      <section className="bg-[#ebe8dc] px-6 py-14">
        <div className="mx-auto max-w-xl text-center">
          <p className="mb-2 text-sm Poppins uppercase tracking-widest text-[#7BC24A]">
            FAQ
          </p>
          <h2 className="mb-2  text-3xl font-bold text-neutral-800">
            Frequently Asked Questions
          </h2>
          <p className="mb-8 text-sm text-neutral-500">
            Quick answers to help you plan your perfect stay.
          </p>
          <div className="flex flex-col gap-3 text-left">
            {faqs.map(({ q, a }) => (
              <div
                key={q}
                className="flex gap-3 items-center rounded-2xl bg-white px-5 py-4 shadow-sm"
              >
                <span className="mt-0.5 flex p-2 h-fit w-fit shrink-0 items-center justify-center rounded-full bg-[#eaf5e0] text-xl text-[#7BC24A]">
                  <FontAwesomeIcon icon={faCircleQuestion} />
                </span>
                <div>
                  <h3 className="mb-1 text-xs font-bold text-neutral-800">{q}</h3>
                  <p className="text-xs leading-relaxed text-neutral-500">{a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
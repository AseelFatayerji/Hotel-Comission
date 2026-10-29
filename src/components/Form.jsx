import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";

const topics = ["Booking", "General Question", "Events", "Other"];

const label = "mb-1 block text-sm text-neutral-700";
const field =
  "w-full rounded-full border border-[#e4e8d8] bg-[#f6f8ef] px-4 py-2.5 text-sm text-neutral-700 outline-none placeholder:text-neutral-400 focus:border-[#1f6f85]";

export default function ContactForm() {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);
    formData.append("access_key", "5456b495-3f0a-456c-bc9c-079526f1ea5f");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      setResult("Error");
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-4 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm"
    >
      <h3 className=" text-2xl font-bold text-neutral-800">
        Send Us a Message
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className={label}>First Name</span>
          <input
            name="first_name"
            type="text"
            placeholder="Your first name"
            className={field}
            required
          />
        </label>
        <label>
          <span className={label}>Last Name</span>
          <input
            name="last_name"
            type="text"
            placeholder="Your last name"
            className={field}
            required
          />
        </label>
      </div>
      <label>
        <span className={label}>Email Address</span>
        <input
          name="email"
          type="email"
          placeholder="you@example.com"
          className={field}
          required
        />
      </label>
      <label>
        <span className={label}>Subject</span>
        <select name="subject" defaultValue="" className={field} required>
          <option value="" disabled>
            Select a topic
          </option>
          {topics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span className={label}>Message</span>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us how we can help..."
          className={`${field} rounded-xl`}
          required
        />
      </label>
      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-full bg-[#1f6f85] py-3 text-sm Poppins font-medium text-white"
      >
        Send Message
        <FontAwesomeIcon icon={faPaperPlane} className="text-xs" />
      </button>
      {result && <span className="text-sm text-neutral-600">{result}</span>}
    </form>
  );
}
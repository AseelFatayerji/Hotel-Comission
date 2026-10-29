import React from "react";

function CallToAction() {
  const ctaBg =
    "https://ik.imagekit.io/sas2seqly/LopInn/Reception%205.HEIC?tr=f-auto";
  return (
    <div>
      <section className="relative w-screen overflow-hidden px-6 py-16 text-center font-['DM_Sans']">
        <img
          src={ctaBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1f7389]/75" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="mb-5 font-['PT_Serif'] text-4xl font-bold text-white md:text-[42px]">
            Ready for Your Peaceful Escape?
          </h2>
          <p className="mx-auto mb-7 max-w-md text-[15px] leading-relaxed text-white/80">
            Book your stay today and let us take care of everything. Families
            always welcome.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="rounded-full  bg-[#3a7d1e]  px-7 py-3 text-sm font-medium text-white hover:bg-[#649f3c]">
              Book Your Stay
            </button>
            <button className="rounded-full bg-white/35 px-7 py-3 text-sm font-medium text-white hover:bg-white hover:text-black">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CallToAction;

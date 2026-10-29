import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const images = {
  room: "https://ik.imagekit.io/sas2seqly/LopInn/Deluxe.jpg?updatedAt=1773022594054",
  desk: "https://ik.imagekit.io/sas2seqly/LopInn/Reception%203.HEIC",
  suite: "https://ik.imagekit.io/sas2seqly/LopInn/IMG_3612.HEIC",
  lobby: "https://ik.imagekit.io/sas2seqly/LopInn/Reception%204.HEIC",
  guide: "https://ik.imagekit.io/sas2seqly/LopInn/Guides.HEIC",
};

export default function Gallery() {
  return (
    <section className="bg-[#f6fcfc] py-16 font-['DM_Sans']">
      <div className="mx-auto max-w-280">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs uppercase Poppins font-bold tracking-widest text-[#3f8f1f]">
              Photo Gallery
            </p>
            <h2 className="mb-3 font-['PT_Serif'] text-5xl font-bold text-neutral-900">
              Explore Life at the Inn
            </h2>
            <p className="text-[15px] text-neutral-500">
              Glimpses of moments and spaces that make Land of Peace Inn truly
              special.
            </p>
          </div>
          <a
            href="/Gallery"
            className="inline-flex items-center gap-1.5 text-sm font-medium Poppins text-[#3f8f1f] hover:underline"
          >
            See Full Gallery <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-[2.06fr_1fr_1fr] md:grid-rows-[208px_208px]">
          <img
            src={images.room}
            alt="Guest room"
            className="col-span-2 h-64 w-full rounded-2xl object-cover md:col-span-1 md:row-span-2 md:h-full"
          />
          <img
            src={images.desk}
            alt="desk"
            className="h-40 w-full rounded-2xl object-cover md:h-full"
          />
          <img
            src={images.suite}
            alt="Suite"
            className="h-40 w-full rounded-2xl object-cover md:h-full"
          />
          <img
            src={images.lobby}
            alt="lobby"
            className="h-40 w-full rounded-2xl object-cover md:h-full"
          />
          <img
            src={images.guide}
            alt="guide"
            className="h-40 w-full rounded-2xl object-cover md:h-full"
          />
        </div>
      </div>
    </section>
  );
}

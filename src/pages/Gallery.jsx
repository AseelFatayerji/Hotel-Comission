function Category({ title, images, index }) {
  return (
    <section
      className={`px-6 py-14 ${index % 2 === 0 ? "bg-[#faf9f4]" : "bg-[#ebe8dc]"}`}
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-center  text-3xl font-bold text-neutral-800">
          {title}
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {images.map(({ src, alt, wide }) => (
            <div
              key={alt}
              className={`group aspect-4/5 overflow-hidden rounded-2xl bg-neutral-200 ${
                wide ? "md:col-span-2 md:aspect-auto" : ""
              }`}
            >
              <img
                src={src}
                alt={alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function GalleryPage() {
  const categories = [
    {
      title: "Best Views",
      images: [
        { src: "", alt: "Best Views 1" },
        { src: "", alt: "Best Views 2" },
        { src: "", alt: "Best Views 3" },
        { src: "", alt: "Best Views 4", wide: true },
        { src: "", alt: "Best Views 5" },
      ],
    },
    {
      title: "Rooms",
      images: [
        { src: "", alt: "Rooms 1" },
        { src: "", alt: "Rooms 2" },
        { src: "", alt: "Rooms 3" },
        { src: "", alt: "Rooms 4", wide: true },
        { src: "", alt: "Rooms 5" },
      ],
    },
    {
      title: "General Interior",
      images: [
        { src: "", alt: "General Interior 1" },
        { src: "", alt: "General Interior 2" },
        { src: "", alt: "General Interior 3" },
        { src: "", alt: "General Interior 4", wide: true },
        { src: "", alt: "General Interior 5" },
      ],
    },
  ];
  return (
    <div className="w-screen font-['DM_Sans']">
      <header className="bg-[#1f6f85]  px-6 py-24 text-center">
        <p className="mb-2 text-sm  Poppins uppercase tracking-widest text-[#f5e92a]">
          Our Visual Story
        </p>
        <h1 className="mb-3  text-4xl font-bold text-white md:text-5xl">
          A Glimpse Into Life at the Inn
        </h1>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-white/75 md:text-base">
          Every corner of Land of Peace Inn tells a story of warmth, nature, and
          joyful moments shared by families.
        </p>
      </header>

      {categories.map((cat, i) => (
        <Category key={cat.title} {...cat} index={i} />
      ))}
    </div>
  );
}

// client/src/pages/ArtistProfile.jsx
import { Link, useSearchParams } from "react-router-dom";

const ARTISTS_DATA = {
  dana: {
    name: "Artist Dana Ahmad",
    bio: "Art is my language for expressing reality.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
    artwork: {
      id: 1,
      title: "Water Lily Bridge",
      image:
        "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=80",
    },
  },
  ali: {
    name: "Artist Ali Khalid",
    bio: "Art is my language for expressing reality.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
    artwork: {
      id: 2,
      title: "Sunset Harbor",
      image:
        "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=900&q=80",
    },
  },
};

export default function ArtistProfile() {
  const [searchParams, setSearchParams] = useSearchParams();
  const key = searchParams.get("artist") === "ali" ? "ali" : "dana";
  const artist = ARTISTS_DATA[key];

  return (
    <div className="min-h-screen bg-coco-bg text-coco-fg flex flex-col">
      {/* الشريط العلوي المطابق لتصميم Profile في فيقما */}
      <header className="flex items-center justify-between px-6 md:px-12 py-6">
        <div className="flex items-center gap-8 md:gap-14">
          <span className="text-xl md:text-2xl font-normal text-coco-fg">
            Profile
          </span>

          <div className="flex items-center gap-4 text-coco-fg/85">
            <Link
              to="/home"
              aria-label="Home"
              title="Home"
              className="hover:text-coco-accent transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z"
                />
              </svg>
            </Link>

            <Link
              to="/checkout"
              aria-label="Cart"
              title="Cart"
              className="hover:text-coco-accent transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 7H6"
                />
                <circle cx="9" cy="19" r="1.3" fill="currentColor" />
                <circle cx="17" cy="19" r="1.3" fill="currentColor" />
              </svg>
            </Link>
          </div>
        </div>

        {/* يمين: أيقونة المشاركة/الرجوع + شعار COCO */}
        <div className="flex items-center gap-6 md:gap-10">
          <button
            type="button"
            onClick={() =>
              setSearchParams({ artist: key === "dana" ? "ali" : "dana" })
            }
            aria-label="Switch Artist Preview"
            title="Switch Artist (Dana / Ali)"
            className="text-coco-fg/85 hover:text-coco-accent transition-colors cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 7l5 5-5 5M4 18v-2a4 4 0 0 1 4-4h12"
              />
            </svg>
          </button>

          <Link
            to="/"
            aria-label="COCO Home"
            className="flex items-center gap-1.5 text-coco-fg font-bold tracking-widest text-xl"
          >
            <span>COCO</span>
            <span className="inline-flex items-center gap-0.5" aria-hidden="true">
              <span className="w-4 h-4 rounded-full bg-coco-fg inline-block" />
              <span className="w-4 h-4 rounded-full bg-coco-fg inline-block" />
            </span>
          </Link>
        </div>
      </header>

      {/* المحتوى الرئيسي لملف الفنان */}
      <main className="flex-1 flex flex-col items-center px-6 pt-2 pb-16 text-center">
        {/* صورة الفنان البيضاوية */}
        <div className="w-32 h-40 md:w-36 md:h-44 rounded-full overflow-hidden bg-[#e5e5e5] mb-6 shadow-md">
          <img
            src={artist.avatar}
            alt={artist.name}
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* اسم الفنان والنبذة */}
        <h1 className="font-serif text-lg md:text-xl text-coco-fg mb-3">
          {artist.name}
        </h1>
        <p className="font-serif text-base md:text-lg text-coco-fg/95 max-w-md mb-10">
          {artist.bio}
        </p>

        {/* قسم Artwork */}
        <section aria-labelledby="artist-artwork-heading" className="w-full max-w-md">
          <h2
            id="artist-artwork-heading"
            className="font-serif text-lg md:text-xl text-coco-fg mb-4"
          >
            Artwork
          </h2>

          <Link
            to={`/artwork/${artist.artwork.id}`}
            className="block mx-auto w-full max-w-[360px] p-3 bg-[#7c5a2b] border-4 border-[#b88a5a] shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
          >
            <div className="border-2 border-[#e0ba7d] overflow-hidden">
              <img
                src={artist.artwork.image}
                alt={artist.artwork.title}
                className="w-full h-56 md:h-64 object-cover"
              />
            </div>
          </Link>
        </section>
      </main>
    </div>
  );
}

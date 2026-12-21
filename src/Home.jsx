// client/src/pages/Home.jsx
import { Link } from "react-router-dom";
import ThemeShell from "../components/layout/ThemeShell";

const POPULAR_ARTWORKS = [
  {
    id: 1,
    title: "Orchestra Night",
    image:
      "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=800&q=80",
    tilt: "md:-rotate-1",
  },
  {
    id: 2,
    title: "White Swan Study",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    tilt: "md:rotate-0",
  },
  {
    id: 3,
    title: "Vibrant Gathering",
    image:
      "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=800&q=80",
    tilt: "md:rotate-1",
  },
  {
    id: 4,
    title: "Golden Salon",
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80",
    tilt: "md:-rotate-1",
  },
];

const FEATURED_ARTISTS = [
  {
    id: 1,
    name: "sara",
    rating: "4.9",
    likes: "3.2k Likes",
    trending: false,
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    name: "Ali",
    rating: "4.9",
    likes: "3.2k Likes",
    trending: false,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    name: "sara",
    rating: "4.9",
    likes: "3.2k Likes",
    trending: true,
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
  },
];

export default function Home() {
  return (
    <ThemeShell variant="dark" title="Home">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-12">
        {/* قسم Most popular */}
        <section aria-labelledby="most-popular-heading" className="space-y-8">
          <h1
            id="most-popular-heading"
            className="text-3xl md:text-5xl font-serif text-center text-coco-fg tracking-wide"
          >
            Most popular
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-center">
            {POPULAR_ARTWORKS.map((artwork) => (
              <Link
                key={artwork.id}
                to={`/artwork/${artwork.id}`}
                className={`group block overflow-hidden bg-coco-card border border-coco-fg/10 transition-transform duration-300 hover:scale-[1.02] ${artwork.tilt}`}
              >
                <img
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-44 md:h-52 object-cover"
                />
              </Link>
            ))}
          </div>
        </section>

        {/* قسم الفنانين بالأسفل */}
        <section aria-label="Featured Artists" className="pt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_ARTISTS.map((artist) => (
              <Link
                key={artist.id}
                to="/artist"
                className="relative flex items-center gap-4 p-4 rounded-2xl bg-coco-card border border-coco-fg/10 hover:border-coco-accent/60 transition-colors"
              >
                {artist.trending && (
                  <span className="text-xs font-serif text-coco-fg/90 self-start pt-1">
                    Trending Artist
                  </span>
                )}

                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-20 h-24 rounded-lg object-cover shrink-0 bg-coco-bg"
                />

                <div className="space-y-1 text-sm">
                  <p className="font-serif text-base text-coco-fg">
                    Artist:{artist.name}
                  </p>
                  <p className="text-coco-fg/85">★ {artist.rating}</p>
                  <p className="text-coco-fg/85">♥ {artist.likes}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </ThemeShell>
  );
}

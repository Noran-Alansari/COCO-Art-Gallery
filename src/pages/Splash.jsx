// client/src/pages/Splash.jsx
import { Link } from "react-router-dom";

export default function Splash() {
  return (
    <div className="min-h-screen bg-coco-bg text-coco-fg flex items-center justify-center px-4 py-10">
      {/* الحاوية الوسطى ذات الصورة الخلفية الدافئة */}
      <div className="relative w-full max-w-4xl min-h-[460px] md:min-h-[520px] flex flex-col items-center justify-center overflow-hidden px-6 py-12 text-center">
        {/* صورة الخلفية المعتمة */}
        <img
          src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=80"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/75"
        />

        {/* المحتوى الأوسط */}
        <div className="relative z-10 flex flex-col items-center">
          {/* شعار COCO الهندسي */}
          <div
            aria-label="COCO"
            className="flex items-center justify-center gap-1 mb-6 select-none"
          >
            {/* C */}
            <svg className="w-8 h-11 text-white" viewBox="0 0 36 48" fill="currentColor">
              <path d="M28 4A20 20 0 1 0 28 44V33a9 9 0 1 1 0-18V4Z" />
            </svg>
            {/* O ممتدة */}
            <div className="w-20 h-11 rounded-full bg-white" />
            {/* C */}
            <svg className="w-8 h-11 text-white" viewBox="0 0 36 48" fill="currentColor">
              <path d="M28 4A20 20 0 1 0 28 44V33a9 9 0 1 1 0-18V4Z" />
            </svg>
            {/* O دائرية */}
            <div className="w-11 h-11 rounded-full bg-white" />
          </div>

          {/* العبارة الترحيبية */}
          <h1 className="font-serif text-2xl md:text-3xl text-white tracking-wide mb-6">
            Discover Art Beyond Walls
          </h1>

          {/* زر Enter */}
          <Link
            to="/login"
            className="inline-flex items-center justify-center min-w-[160px] rounded-lg bg-white/25 hover:bg-white/35 backdrop-blur-sm px-10 py-2.5 text-base font-medium text-white transition"
          >
            Enter
          </Link>
        </div>
      </div>
    </div>
  );
}

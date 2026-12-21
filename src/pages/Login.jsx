// client/src/pages/Login.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    navigate("/home");
  }

  return (
    <div className="min-h-screen bg-coco-bg text-coco-fg flex items-center justify-center px-4 py-10">
      {/* الحاوية الوسطى ذات الصورة الخلفية الدافئة */}
      <div className="relative w-full max-w-4xl min-h-[460px] md:min-h-[520px] flex flex-col items-center justify-center overflow-hidden px-6 py-12">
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

        {/* محتوى تسجيل الدخول */}
        <div className="relative z-10 w-full max-w-xs flex flex-col items-center">
          {/* شعار COCO الهندسي */}
          <Link
            to="/"
            aria-label="COCO Home"
            className="flex items-center justify-center gap-1 mb-10 select-none"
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
          </Link>

          <form onSubmit={handleSubmit} className="w-full flex flex-col items-center gap-4">
            <label htmlFor="login-email" className="sr-only">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full rounded-full bg-white/25 backdrop-blur-sm px-6 py-3 text-center text-white placeholder-white/90 text-base focus:outline-none focus:ring-2 focus:ring-coco-accent transition"
            />

            <label htmlFor="login-password" className="sr-only">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-full bg-white/25 backdrop-blur-sm px-6 py-3 text-center text-white placeholder-white/90 text-base focus:outline-none focus:ring-2 focus:ring-coco-accent transition"
            />

            <button
              type="submit"
              className="mt-4 text-xl font-normal text-white hover:text-coco-accent transition-colors cursor-pointer"
            >
              Login
            </button>
          </form>

          <Link
            to="/register"
            className="mt-5 text-sm md:text-base text-white/90 hover:text-coco-accent transition-colors"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}

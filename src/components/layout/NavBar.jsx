// client/src/components/layout/NavBar.jsx
import { Link, NavLink } from "react-router-dom";

export default function NavBar({ title = "Home" }) {
  const linkClass = ({ isActive }) =>
    `text-sm md:text-base transition-colors ${
      isActive
        ? "text-coco-fg font-semibold underline underline-offset-4"
        : "text-coco-fg/75 hover:text-coco-fg"
    }`;

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 px-6 md:px-12 py-5 bg-coco-bg text-coco-fg border-b border-coco-fg/10">
      {/* يسار: عنوان الصفحة الحالية + أيقونات الحساب والسلة */}
      <div className="flex items-center gap-6">
        <Link to="/home" className="text-lg md:text-xl font-medium text-coco-fg">
          {title}
        </Link>

        <div className="flex items-center gap-3 text-coco-fg/85">
          <Link
            to="/profile"
            aria-label="User Profile"
            title="User Profile"
            className="w-7 h-7 rounded-full border border-coco-fg/70 flex items-center justify-center text-xs hover:border-coco-accent hover:text-coco-accent transition-colors"
          >
            👤
          </Link>
          <Link
            to="/checkout"
            aria-label="Cart"
            title="Cart"
            className="text-base hover:text-coco-accent transition-colors"
          >
            🛒
          </Link>
        </div>
      </div>

      {/* وسط: روابط المعرض والفعاليات */}
      <nav aria-label="Gallery Navigation" className="flex flex-wrap items-center gap-6 md:gap-10">
        <NavLink to="/home" className={linkClass}>
          Gallery
        </NavLink>
        <NavLink to="/events" className={linkClass}>
          Events
        </NavLink>
        <NavLink to="/upcoming-events" className={linkClass}>
          Upcoming Events
        </NavLink>
      </nav>

      {/* يمين: شعار COCO */}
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
    </header>
  );
}

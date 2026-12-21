// components/layout/ThemeShell.jsx
import { useEffect } from "react";
import NavBar from "./NavBar";
export default function ThemeShell({ variant = "dark", title, children }) {
  useEffect(() => { document.documentElement.dataset.theme = variant; }, [variant]);
  return (
    <div className="min-h-screen bg-coco-bg text-coco-fg font-serif">
      <NavBar title={title} />
      <main id="main" className="px-6 pb-12">{children}</main>
    </div>
  );
}

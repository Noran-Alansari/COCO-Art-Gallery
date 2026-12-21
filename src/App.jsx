// client/src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Splash from "./pages/Splash";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ArtistProfile from "./pages/ArtistProfile";
import UserProfile from "./pages/UserProfile";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* صفحات الطالب الأول */}
        <Route path="/" element={<Splash />} />
        <Route path="/splash" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/artist" element={<ArtistProfile />} />
        <Route path="/profile" element={<UserProfile />} />

        {/* مساحة مخصصة لبقية الشاشات الـ 12 المشتركة مع الفريق عند الدمج */}
        {/* مثال: <Route path="/explore" element={<Explore />} /> */}
        {/* مثال: <Route path="/artwork/:id" element={<ArtworkDetails />} /> */}
        {/* مثال: <Route path="/events" element={<Events />} /> */}
        {/* مثال: <Route path="/checkout" element={<Checkout />} /> */}
        {/* مثال: <Route path="/success" element={<Success />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

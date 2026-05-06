import { Link, useLocation } from "react-router-dom";
import { cn } from "../../lib/utils";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="container mx-auto px-6 py-6 flex justify-between items-center" data-purpose="top-navigation">
      <Link to="/" className="text-2xl font-black tracking-widest text-neutral-900">
        DOERS
      </Link>
      <div className="hidden md:flex items-center space-x-8 text-sm font-semibold">
        <Link
          to="/"
          className={cn(
            "transition-colors hover:text-brand-orange",
            location.pathname === "/" ? "text-neutral-900" : "text-neutral-500"
          )}
        >
          Trang chủ
        </Link>
        <Link
          to="/journal"
          className={cn(
            "transition-colors hover:text-brand-orange border-b-2 py-1",
            location.pathname === "/journal" ? "text-brand-orange border-brand-orange" : "text-neutral-500 border-transparent hover:border-brand-orange/30"
          )}
        >
          Nhật ký
        </Link>
      </div>
      <Link
        to="/signup"
        className="bg-brand-orange text-white px-6 py-3 rounded text-sm font-bold hover:bg-orange-600 transition"
      >
        Tham gia ngay
      </Link>
    </nav>
  );
}

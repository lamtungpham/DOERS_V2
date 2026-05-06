import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-32 pb-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16">
          <h2 className="text-6xl lg:text-8xl font-black leading-none tracking-tight mb-8 lg:mb-0">
            Miễn phí &<br />Tự nguyện.
          </h2>
          <div className="text-3xl lg:text-5xl font-medium text-neutral-400 text-right">
            Không ai<br />bị bỏ lại<br />phía sau
          </div>
        </div>
        <div className="mb-32">
          <Link to="/signup" className="inline-block bg-brand-orange text-white px-8 py-4 rounded text-lg font-bold hover:bg-orange-600 transition">
            Tham gia ngay
          </Link>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-neutral-800 pt-8 text-sm text-neutral-400 font-medium">
          <Link to="/" className="text-2xl font-black tracking-widest text-white mb-4 md:mb-0 hover:text-brand-orange transition-colors">DOERS</Link>
          <div className="flex space-x-8">
            <a href="mailto:phanhphieuluuky@gmail.com" className="hover:text-white transition">Email</a>
            <a href="https://www.facebook.com/phanhphieuluuky.518" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Facebook</a>
            <a href="https://www.youtube.com/@phanhphieuluuky.official" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Youtube</a>
            <a href="https://www.tiktok.com/@phanhphieuluuky" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Tiktok</a>
            <a href="https://www.instagram.com/phanhphieuluuky/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

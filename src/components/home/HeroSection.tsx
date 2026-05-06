import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatedNumber } from "../ui/AnimatedNumber";

export default function HeroSection() {
  return (
    <section className="container mx-auto px-6 py-20 relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-brand-orange font-bold uppercase tracking-wider text-sm mb-4 block">DỰ ÁN</span>
          <h1 className="text-7xl lg:text-9xl font-black leading-none mb-6 tracking-tighter">
            Vĩnh Lộc<br />Ước Lễ
          </h1>
          <div className="flex items-center text-neutral-500 font-bold text-2xl group cursor-pointer">
            <span className="mr-4">Squad Pilot</span>
            <ArrowRight className="w-8 h-8 text-brand-orange group-hover:translate-x-2 transition-transform" />
          </div>
        </div>
        <div className="flex flex-col space-y-8 lg:pl-20">
          <div className="flex items-baseline space-x-4">
            <span className="text-6xl lg:text-8xl font-black text-brand-orange leading-none">
              <AnimatedNumber value={300} />
            </span>
            <span className="text-xl lg:text-3xl font-bold">Đơn hàng</span>
          </div>
          <div className="flex items-baseline space-x-4">
            <span className="text-6xl lg:text-8xl font-black text-brand-orange leading-none">
              <AnimatedNumber value={10} suffix="k" />
            </span>
            <span className="text-xl lg:text-3xl font-bold">Lượt xem</span>
          </div>
          <div className="flex items-baseline space-x-4">
            <span className="text-6xl lg:text-8xl font-black text-brand-orange leading-none">
              <AnimatedNumber value={80} />
            </span>
            <span className="text-xl lg:text-3xl font-bold">Ngày lăn xả</span>
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-24 space-x-3 items-center">
        <button className="text-neutral-400 hover:text-black"><ChevronLeft className="w-6 h-6" /></button>
        <div className="w-2.5 h-2.5 rounded-full bg-neutral-300"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-neutral-300"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-black"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-neutral-300"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-neutral-300"></div>
        <button className="text-neutral-400 hover:text-black"><ChevronRight className="w-6 h-6" /></button>
      </div>
    </section>
  );
}

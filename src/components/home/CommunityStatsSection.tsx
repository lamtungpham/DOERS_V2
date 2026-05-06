import { AnimatedNumber } from "../ui/AnimatedNumber";

export default function CommunityStatsSection() {
  return (
    <section className="container mx-auto px-6 py-24">
      <h2 className="text-5xl lg:text-7xl font-black mb-24 tracking-tight leading-tight">
        Cộng đồng<br />đang lớn mạnh
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        <div>
          <div className="text-8xl lg:text-9xl font-black mb-4">
            <AnimatedNumber value={87} />
          </div>
          <div className="text-brand-orange font-bold uppercase tracking-wider text-xl">DOERS (TEEN)</div>
        </div>
        <div>
          <div className="text-8xl lg:text-9xl font-black mb-4">
            <AnimatedNumber value={5} padZero={true} />
          </div>
          <div className="text-brand-orange font-bold uppercase tracking-wider text-xl">BUSINESS OWNERS</div>
        </div>
        <div>
          <div className="text-8xl lg:text-9xl font-black mb-4">
            <AnimatedNumber value={8} padZero={true} />
          </div>
          <div className="text-brand-orange font-bold uppercase tracking-wider text-xl">MENTORS</div>
        </div>
      </div>
    </section>
  );
}

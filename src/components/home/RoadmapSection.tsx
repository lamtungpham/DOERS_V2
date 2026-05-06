const steps = [
  {
    title: "Liftoff",
    description: "Onboard DOERS Squad: nắm brand, hiểu sản phẩm, chốt mục tiêu"
  },
  {
    title: "Factory Run",
    description: "Thực tế tại doanh nghiệp, trải nghiệm quy trình, thảo luận với Business Owner, quay chụp, lấy vibe sáng tạo"
  },
  {
    title: "Go Live",
    description: "Launch kênh, đăng content, test concept sản phẩm, collect phản hồi nhanh"
  },
  {
    title: "Level Up",
    description: "Review số liệu, rút ra insight, cải tiến và tối ưu"
  }
];

export default function RoadmapSection() {
  const currentStepIndex = 0; // Current progress indicator

  return (
    <section className="container mx-auto px-6 py-24">
      <h2 className="text-5xl lg:text-7xl font-black mb-32 tracking-tight">Lộ trình 4 giai đoạn</h2>
      <div className="relative max-w-5xl mx-auto">
        <div className="absolute top-10 left-0 w-full h-0 border-b-2 border-dotted border-neutral-300 z-0"></div>
        {/* Highlighted line up to the current step */}
        <div 
          className="absolute top-10 left-0 h-0 border-b-2 border-brand-orange z-0 transition-all duration-1000"
          style={{ width: `${((currentStepIndex + 0.5) / steps.length) * 100}%` }}
        ></div>

        <div className="flex justify-between items-start relative z-10">
          {steps.map((step, idx) => {
            const isPast = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;
            const isFuture = idx > currentStepIndex;

            return (
              <div key={idx} className="flex flex-col items-center relative group flex-1 cursor-pointer px-2">
                <div className="absolute bottom-full mb-0 bg-neutral-900 border border-neutral-800 p-4 rounded-lg text-sm w-64 text-center text-white shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:-translate-y-4 z-20 pointer-events-none">
                  {step.description}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-neutral-900"></div>
                </div>
                
                <div className="h-20 flex items-center justify-center mb-4 relative z-10">
                  <div className={`rounded-full flex items-center justify-center transition-all duration-300
                    ${isCurrent ? 'w-16 h-16 bg-orange-100 shadow-lg ring-4 ring-white' : 'w-12 h-12'}
                    ${isPast ? 'bg-orange-100' : ''}
                    ${isFuture ? 'bg-neutral-300' : ''}
                    ${isPast ? 'group-hover:w-16 group-hover:h-16 group-hover:shadow-lg group-hover:ring-4 group-hover:ring-white' : ''}
                  `}>
                    <div className={`rounded-full transition-all duration-300
                      ${isCurrent ? 'w-8 h-8 bg-brand-orange' : 'w-4 h-4'}
                      ${isPast ? 'bg-brand-orange' : ''}
                      ${isFuture ? 'bg-neutral-600' : ''}
                      ${isPast ? 'group-hover:w-8 group-hover:h-8' : ''}
                    `}></div>
                  </div>
                </div>

                <div className={`text-center text-base whitespace-pre-line transition-colors duration-300
                  ${isCurrent ? 'font-bold text-black' : 'font-medium text-neutral-600'}
                  ${isPast ? 'group-hover:font-bold group-hover:text-black' : ''}
                `}>
                  {step.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

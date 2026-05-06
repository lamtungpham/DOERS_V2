import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProjectsSection() {
  return (
    <section className="container mx-auto px-6 py-24 border-t-2 border-neutral-200">
      {[
        { title: "Dự án\nđang triển khai", items: ["Cam hoà bình", "Lorem ipsum dolor sit amet.", "Consectetur adipiscing elit.", "Tempor incididunt ut labore et dolore magna aliqua.", "Ut enim ad minim veniam, quis nostrud exercitation.", "Ullamco laboris nisi ut aliquip ex ea commodo consequat."] },
        { title: "Dự án\nsắp ra mắt", items: ["Quis nostrud exercitation.", "Lorem ipsum dolor sit amet.", "Consectetur adipiscing elit.", "Tempor incididunt ut labore et dolore magna aliqua.", "Ut enim ad minim veniam, quis nostrud exercitation.", "Ullamco laboris nisi ut aliquip ex ea commodo consequat."] }
      ].map((section, idx) => (
        <div key={idx} className="grid grid-cols-1 lg:grid-cols-2 gap-16 py-12 border-b-2 border-neutral-200">
          <div>
            <h2 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight whitespace-pre-line">{section.title}</h2>
          </div>
          <div className="flex flex-col space-y-6">
            <ul className="space-y-3 text-lg font-medium text-neutral-800 list-disc pl-6">
              {section.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <div className="flex justify-center mt-8 space-x-3 items-center">
              <button className="text-neutral-400 hover:text-black"><ChevronLeft className="w-5 h-5" /></button>
              <div className="w-2 h-2 rounded-full bg-neutral-300"></div>
              <div className="w-2 h-2 rounded-full bg-black"></div>
              <div className="w-2 h-2 rounded-full bg-neutral-300"></div>
              <div className="w-2 h-2 rounded-full bg-neutral-300"></div>
              <div className="w-2 h-2 rounded-full bg-neutral-300"></div>
              <button className="text-neutral-400 hover:text-black"><ChevronRight className="w-5 h-5" /></button>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

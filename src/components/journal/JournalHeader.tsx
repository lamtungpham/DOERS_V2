import { FileText } from "lucide-react";
import { AnimatedNumber } from "../ui/AnimatedNumber";

export default function JournalHeader() {
  return (
    <header className="mb-24 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-neutral-200 pb-12">
      <div className="max-w-xl">
        <h1 className="text-7xl lg:text-9xl font-black tracking-tighter mb-6">Nhật ký</h1>
        <div className="text-lg text-neutral-600 border-l-2 border-brand-orange pl-4">
          Những thông tin mới nhất về hành trình của DOERS.
        </div>
      </div>
      <div className="mt-8 md:mt-0 flex items-center border border-neutral-200 p-6">
        <FileText className="w-8 h-8 text-brand-orange mr-4" />
        <div>
          <div className="text-5xl font-bold tracking-tighter">
            <AnimatedNumber value={142} />
          </div>
          <div className="text-xs font-bold tracking-widest text-neutral-500 uppercase">Bài viết</div>
        </div>
      </div>
    </header>
  );
}

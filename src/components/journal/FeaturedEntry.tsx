import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function FeaturedEntry() {
  return (
    <section className="mb-24 border border-neutral-200">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="p-12 lg:p-20 flex flex-col justify-center">
          <div className="flex items-center space-x-2 text-xs font-bold tracking-widest text-brand-orange uppercase mb-6">
            <span>Chiến lược</span>
            <span className="text-neutral-300">•</span>
            <span className="text-neutral-500">24 Thg 10, 2024</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold leading-tight mb-8">
            Kiến tạo Động lực: Xây dựng Hệ thống thay vì Mục tiêu
          </h2>
          <p className="text-neutral-600 text-lg mb-12">
            Vì sao chỉ dựa vào ý chí là một chiến lược thất bại đối với những người có thành tích cao. Chúng tôi phân tích khuôn khổ động lực học để thiết kế các môi trường khiến cho việc thực thi trở thành tất yếu thay vì tùy chọn.
          </p>
          <Link to="#" className="flex items-center text-sm font-bold text-brand-orange hover:text-orange-600 transition-colors uppercase tracking-widest">
            <span className="mr-2">Đọc bài viết</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="bg-neutral-100 flex items-center justify-center p-8 border-t lg:border-t-0 lg:border-l border-neutral-200 min-h-[400px]">
          <div className="w-full h-full max-w-sm flex flex-col items-center justify-center space-y-4 opacity-50 grayscale transition-all hover:grayscale-0 hover:opacity-100">
             {/* Decorative mock of the home page section */}
             <div className="flex items-center justify-center space-x-2 w-full">
               <div className="w-4 h-4 rounded-full bg-neutral-400"></div>
               <div className="h-0.5 flex-1 bg-neutral-300"></div>
               <div className="w-6 h-6 rounded-full bg-brand-orange ring-2 ring-orange-200"></div>
               <div className="h-0.5 flex-1 bg-neutral-300"></div>
               <div className="w-4 h-4 rounded-full bg-neutral-400"></div>
               <div className="h-0.5 flex-1 bg-neutral-300"></div>
               <div className="w-4 h-4 rounded-full bg-neutral-400"></div>
             </div>
             <div className="text-center font-bold text-3xl tracking-tighter w-full pt-8">
               Cộng đồng<br/>đang lớn mạnh
             </div>
             <div className="flex space-x-6 w-full justify-center pt-4">
               <div className="text-4xl font-black">87</div>
               <div className="text-4xl font-black">05</div>
               <div className="text-4xl font-black">08</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

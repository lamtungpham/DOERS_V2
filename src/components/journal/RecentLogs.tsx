import { ArrowRight, RotateCw } from "lucide-react";
import { Link } from "react-router-dom";

export default function RecentLogs() {
  return (
    <section>
      <h3 className="text-2xl font-bold mb-8 flex items-center">
        Nhật ký gần đây
        <span className="ml-4 flex-1 h-px bg-neutral-200"></span>
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {[
          { cat: "Thực thi", date: "18 Thg 10, 2024", title: "Loại bỏ Lực cản khi Bắt đầu", excerpt: "Cách tiếp cận tối giản (brutalist) trong thiết kế không gian làm việc. Nếu nó không phục vụ cho nhiệm vụ ngay lập tức, nó sẽ bị loại bỏ. Quy tắc 5 phút để bắt đầu làm việc sâu (deep work)." },
          { cat: "Tư duy", date: "12 Thg 10, 2024", title: "Giá trị của Không gian trống", excerpt: "Tại sao việc lên lịch cho sự trống rỗng hoàn toàn lại là hành động quyết liệt nhất mà bạn có thể thực hiện để ngăn ngừa kiệt sức và nuôi dưỡng tư duy đa chiều." },
          { cat: "Công cụ", date: "05 Thg 10, 2024", title: "Kiểm toán: Kho Công nghệ Tối giản", excerpt: "Một sự phân tích thẳng thắn về các phần mềm chúng tôi thực sự sử dụng so với những gì đã loại bỏ. Thay thế các bảng điều khiển phức tạp bằng các tệp văn bản đơn giản." }
        ].map((post, idx) => (
          <div key={idx} className="border border-neutral-200 p-8 flex flex-col">
            <div className="flex justify-between items-center text-xs font-bold tracking-widest uppercase mb-6">
              <span className="text-brand-orange">{post.cat}</span>
              <span className="text-neutral-500">{post.date}</span>
            </div>
            <h4 className="text-2xl font-bold mb-4">{post.title}</h4>
            <p className="text-neutral-600 flex-1 mb-8">{post.excerpt}</p>
            <Link to="#" className="flex items-center text-sm font-bold border-t border-neutral-200 pt-4 hover:text-brand-orange transition-colors">
              <span className="mr-2 uppercase tracking-wide">Xem nhật ký</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <button className="flex items-center space-x-2 border border-neutral-200 px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-neutral-50 transition-colors">
          <span>Tải các bài trước</span>
          <RotateCw className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}

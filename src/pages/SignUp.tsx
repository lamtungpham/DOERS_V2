import { useState } from "react";
import { Link } from "react-router-dom";
import { Quote, User } from "lucide-react";
import Footer from "../components/layout/Footer";
import { AnimatedNumber } from "../components/ui/AnimatedNumber";
import RoadmapSection from "../components/home/RoadmapSection";
import CommunityStatsSection from "../components/home/CommunityStatsSection";

const InputField = ({ label, id, type = "text", required = false, placeholder = "" }: any) => (
  <div className="mb-6">
    <label htmlFor={id} className="block text-xs font-bold tracking-widest text-neutral-600 mb-2 uppercase">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input 
      type={type} 
      id={id} 
      className="w-full bg-white border border-neutral-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none p-4 text-base transition-colors" 
      placeholder={placeholder} 
      required={required} 
    />
  </div>
);

const TextareaField = ({ label, id, required = false, placeholder = "", rows = 4 }: any) => (
  <div className="mb-6">
    <label htmlFor={id} className="block text-xs font-bold tracking-widest text-neutral-600 mb-2 uppercase">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <textarea 
      id={id} 
      rows={rows}
      className="w-full bg-white border border-neutral-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none p-4 text-base transition-colors resize-y min-h-[100px]" 
      placeholder={placeholder} 
      required={required} 
    />
  </div>
);

export default function SignUp() {
  const [role, setRole] = useState<'doer' | 'business' | 'mentor'>('doer');

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow flex flex-col md:flex-row">
        <section className="flex-1 flex flex-col justify-center px-6 py-20 md:px-[5%] lg:px-[10%] xl:px-[15%]">
          <div className="w-full max-w-2xl mx-auto">
            <h1 className="text-5xl lg:text-6xl font-black tracking-tight mb-8">Gia nhập cộng đồng DOERS</h1>
            
            <div className="flex w-full mb-10 border-b border-neutral-200 pb-4 gap-2">
              <button 
                onClick={() => setRole('doer')}
                className={`flex-1 py-3 px-2 text-center font-bold text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer ${role === 'doer' ? 'bg-brand-orange text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`}
              >
                DOERS (Teen)
              </button>
              <button 
                onClick={() => setRole('business')}
                className={`flex-1 py-3 px-2 text-center font-bold text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer ${role === 'business' ? 'bg-brand-orange text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`}
              >
                Business Owner
              </button>
              <button 
                onClick={() => setRole('mentor')}
                className={`flex-1 py-3 px-2 text-center font-bold text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer ${role === 'mentor' ? 'bg-brand-orange text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`}
              >
                Mentor
              </button>
            </div>
            
            <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
              {role === 'doer' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                    <InputField id="parentName" label="Họ tên phụ huynh" required />
                    <InputField id="parentPhone" label="Số điện thoại phụ huynh" type="tel" required />
                    <InputField id="parentEmail" label="Email phụ huynh" type="email" required />
                    <InputField id="location" label="Nơi sinh sống hiện tại" required />
                    <InputField id="childName" label="Họ tên của con" required />
                    <InputField id="childYear" label="Năm sinh của con" type="number" required />
                    <InputField id="childPhone" label="Số điện thoại của con (nếu có)" type="tel" />
                    <InputField id="childEmail" label="Email của con (nếu có)" type="email" />
                  </div>
                  <TextareaField id="childIntro" label="Một câu giới thiệu ngắn gọn về con" rows={2} required />
                  <InputField id="availableTime" label="Con có thể tham gia chương trình vào thời gian nào?" required placeholder="VD: Các buổi tối cuối tuần..." />
                  
                  <div className="flex items-start gap-4 mb-6 mt-4 p-4 bg-orange-50 border border-orange-100">
                    <input type="checkbox" id="commitment" required className="mt-1 w-5 h-5 accent-brand-orange" />
                    <label htmlFor="commitment" className="text-sm font-medium text-neutral-800 leading-relaxed">
                      Phụ huynh cam kết đã đọc, hiểu và đồng ý hỗ trợ con tham gia trọn vẹn chương trình DOERS. Phụ huynh hiểu rằng đây là một chương trình hành động nhằm giúp con hiểu thế giới thực và biết tạo ra giá trị thật.
                    </label>
                  </div>
                </div>
              )}

              {role === 'business' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                    <InputField id="bizName" label="Họ và tên" required />
                    <InputField id="bizPhone" label="Số điện thoại" type="tel" required />
                    <InputField id="bizLocation" label="Khu vực (Tỉnh/Thành phố)" required />
                    <InputField id="bizProduct" label="Tên sản phẩm/thương hiệu mà cô chú/anh chị tâm huyết nhất là gì ạ?" required />
                  </div>
                  
                  <TextareaField id="bizLove" label="Điều gì làm cô chú/anh chị yêu sản phẩm của mình nhất và muốn tụi con lan tỏa nó tới mọi người?" required />
                  <TextareaField id="bizChannels" label="Cô chú/anh chị đã có kênh/phương tiện truyền thông chưa? Nếu có, hãy đính kèm link ạ" rows={2} required />
                  <TextareaField id="bizUpdate" label="Cô chú muốn team DOERS làm mới phần nào nhất? (VD: Quay clip kể chuyện, chụp ảnh sản phẩm, lập kênh TikTok/Shopee, hay tư vấn cách dùng AI làm nội dung...)" required />
                  <TextareaField id="bizExperience" label="Nếu team xuống tận nơi, cô chú sẵn lòng cho tụi con lăn xả vào công đoạn nào để hiểu nghề nhất ạ? (Ví dụ: với làm mắm -> được đến xưởng làm sạch nguyên liệu, trộn, ngâm,....)" required />
                  <InputField id="bizTime" label="Thời điểm tốt nhất để tụi con có thể đến trải nghiệm là khi nào ạ? (Câu hỏi quan trọng đối với các sản phẩm mang tính mùa vụ ạ)" required />
                  <TextareaField id="bizSupport" label="Cô chú có thể hỗ trợ team chỗ ngủ nghỉ và ăn uống đơn giản cho nhóm 5-6 bạn được không ạ? (Tụi con đi để làm, nên cực kỳ dễ nuôi!)" rows={2} required />
                  <TextareaField id="bizRules" label="Cô chú có nội quy hay lưu ý gì đặc biệt cho các DOERS không ạ?" rows={2} />
                </div>
              )}

              {role === 'mentor' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                    <InputField id="mentorName" label="Họ và tên" required />
                    <InputField id="mentorPhone" label="Số điện thoại" type="tel" required />
                    <InputField id="mentorLocation" label="Khu vực (Tỉnh/Thành phố)" required />
                  </div>
                  
                  <div className="mb-6">
                    <label className="block text-xs font-bold tracking-widest text-neutral-600 mb-2 uppercase">
                      Cô chú/anh chị đang giỏi và dày dặn kinh nghiệm nhất ở mảng nào ạ? <span className="text-red-500">*</span>
                    </label>
                    <select id="mentorExpertise" className="w-full bg-white border border-neutral-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none p-4 text-base transition-colors" required>
                      <option value="">-- Chọn mảng chuyên môn --</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Bán hàng">Bán hàng</option>
                      <option value="Quản lý">Quản lý</option>
                      <option value="Khác">Khác</option>
                    </select>
                  </div>
                  
                  <InputField id="mentorExpertiseOther" label="Nếu chọn Khác, vui lòng điền chuyên môn của cô chú/anh chị" />
                  
                  <TextareaField id="mentorRole" label='Kiểu Mentor mà cô chú/anh chị muốn "nhập vai"' rows={2} required />
                  <InputField id="mentorTime" label="Cô chú/anh chị có thể dành bao nhiêu thời gian cho team DOERS ạ? (VD: Chat online khi cần, 1 buổi cafe/tháng, hay 1 tiếng mỗi tuần...)" required />
                  <TextareaField id="mentorMessage" label="Điều cô chú/anh chị muốn nhắn nhủ tới team DOERS" rows={3} />
                </div>
              )}
              
              <button 
                type="submit" 
                className="w-full bg-brand-orange text-white text-xl font-bold py-4 px-8 mt-8 hover:bg-orange-600 transition-all duration-75 active:scale-95 flex justify-center cursor-pointer"
              >
                Gửi đăng ký
              </button>
            </form>
          </div>
        </section>
        
        <section className="hidden md:flex flex-1 bg-inverse-surface flex-col justify-between p-12 relative overflow-hidden bg-neutral-900 border-l border-neutral-200">
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <div className="absolute top-12 -left-12 w-[1400px] scale-[0.55] origin-top-left opacity-[0.15] grayscale invert">
              <RoadmapSection />
              <div className="-mt-20">
                <CommunityStatsSection />
              </div>
            </div>
            {/* Dark overlay for contrast */}
            <div className="absolute inset-0 bg-neutral-900/10"></div>
          </div>
          
          <div className="relative z-10 p-12 border-l border-dotted border-neutral-500 h-full flex flex-col justify-center">
            <div className="mb-0">
              <span className="text-9xl font-black text-brand-orange block mb-6 tracking-tighter">
                <AnimatedNumber value={10} suffix="k+" />
              </span>
              <h2 className="text-5xl font-bold text-orange-100 max-w-md leading-tight">
                Các Doer hành động mỗi ngày.
              </h2>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import RegisterContainer from '@/features/auth/components/RegisterContainer';

const Page = () => {
  
  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row transition-colors duration-300">
      {/* Cột Trái: Ảnh và Quote (Giống bố cục bạn yêu cầu) */}
      <div className="relative w-full md:w-1/2 min-h-[40vh] md:min-h-screen bg-muted overflow-hidden">
        {/* Logo & Brand Name */}
        <Link
          href="/"
          className="absolute top-6 left-6 z-30 flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <Image
            src="/Images/logo.png"
            alt="Logo"
            width={40}
            height={40}
            className="rounded-lg shadow-md"
          />
          <span className="text-white font-bold text-xl drop-shadow-md">
            Fast English
          </span>
        </Link>

        <Image
          src="/Images/21.jpg"
          alt="Register Background"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center"
        />

        {/* Overlay che mờ để text dễ đọc */}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

        <div className="absolute bottom-12 left-12 right-12 z-20 text-white">
          <blockquote className="text-2xl font-serif italic mb-4 drop-shadow-md">
            &quot;An investment in knowledge pays the best interest.&quot;
          </blockquote>
          <cite className="text-sm font-semibold opacity-90 not-italic block drop-shadow-md">
            — Benjamin Franklin
          </cite>
        </div>
      </div>

      {/* Cột Phải: Form Đăng ký */}
      <RegisterContainer />
    </div>
  );
};

export default Page;

import React from 'react'
import Image from "next/image";
import { useTranslations } from "next-intl";
const Section = () => {
  const t = useTranslations("home");
  return (
    <section className="min-h-screen bg-background px-6 py-24 md:py-32 transition-colors duration-300">
      <div className="mx-auto max-w-7xl">
        {/* Tăng gap từ 20 lên 32 ở màn hình lớn để tạo khoảng trống */}
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 lg:gap-32">
          
          {/* Left: Text + Buttons */}
          <div className="flex flex-col items-start space-y-8 text-left">
            {/* Title: Loại bỏ block để chữ nằm trên cùng dòng nếu đủ chỗ */}
            <h1 className="text-4xl font-bold leading-[1.1] text-foreground sm:text-5xl lg:text-7xl">
              {t("title")}{" "}
              <span className="text-primary italic font-serif inline-block">
                {t("titleHighlight")}
              </span>
            </h1>
    
            {/* Description: Thêm max-w để text không bị tràn quá dài */}
            <p className="max-w-120 text-lg text-muted-foreground sm:text-xl">
              {t("content")}
            </p>
    
            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <button className="rounded-lg bg-primary px-8 py-4 text-base font-medium text-primary-foreground transition-all hover:opacity-90 shadow-md sm:text-lg">
                {t("contentButtonPrimary")} →
              </button>
    
              <button className="rounded-lg border-2 border-primary px-8 py-4 text-base font-medium text-primary transition-all hover:bg-primary hover:text-primary-foreground sm:text-lg">
                {t("contentButtonSecond")}
              </button>
            </div>
    
            {/* Social Proof */}
            <p className="flex items-center gap-3 text-sm text-muted-foreground sm:text-base italic">
              <span className="text-2xl opacity-80">🏅</span>
              {t("description")}
            </p>
          </div>
    
          {/* Right: Image */}
          <div className="relative w-full">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-border shadow-2xl transition-transform hover:scale-[1.02]">
              <Image
                src="/Images/image.png"
                alt="Study desk with book and coffee"
                width={800}
                height={1000}
                className="aspect-1 object-cover" // Đổi thành 4/5 để giống tỉ lệ ảnh dọc trong mẫu
                priority
              />
              <div className="absolute inset-0 bg-primary/5 mix-blend-multiply" />
            </div>
          </div>
    
        </div>
      </div>
    </section>
  )
}

export default Section
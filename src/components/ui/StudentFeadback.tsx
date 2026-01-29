'use client'
import React from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'

// Import CSS của Swiper
import 'swiper/css'
import 'swiper/css/pagination'

const feedbacks = [
  {
    quote: "The curriculum here is more than just language; it's a bridge to academic success. I finally feel prepared for my graduate seminars.",
    author: "Sofia Martinez",
    role: "Economics Graduate Student, NYU",
    avatar: "/Images/avata3.png"
  },
  {
    quote: "The personalized feedback system helped me identify subtle grammatical errors I've been making for years.",
    author: "Maria Rodriguez",
    role: "Legal Researcher",
    avatar: "/Images/avata2.png"
  },
  {
    quote: "A truly transformative experience. The cultural nuances taught here are invaluable for international business.",
    author: "Liam Chen",
    role: "International Trade Consultant",
    avatar: "/Images/avata1.png"
  }
]

const StudentFeedback = () => {
  return (
    <section className="py-20 bg-secondary/30 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{
            clickable: true,
            renderBullet: (index, className) => {
              // Custom dot để ăn theo màu primary của bạn
              return `<span class="${className} bg-primary! opacity-30!"></span>`;
            },
          }}
          className="max-w-4xl"
        >
          {feedbacks.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="text-center space-y-8 pb-12">
                {/* Quote Icon */}
                <div className="flex justify-center">
                  <span className="text-6xl text-primary/30 font-serif leading-none">“</span>
                </div>

                {/* Testimonial Content */}
                <p className="text-2xl md:text-3xl font-serif italic text-foreground leading-relaxed px-4">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="flex flex-col items-center space-y-4">
                  {/* Avatar */}
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary shadow-lg bg-card">
                    <Image
                      src={item.avatar}
                      alt={item.author}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Author Info */}
                  <div>
                    <h4 className="text-lg font-bold text-foreground">
                      {item.author}
                    </h4>
                    <p className="text-sm text-muted-foreground uppercase tracking-wider">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* CSS Overrides để các chấm pagination ăn theo màu primary của Tailwind v4 */}
      <style jsx global>{`
        .swiper-pagination-bullet-active {
          background-color: var(--primary) !important;
          opacity: 1 !important;
          width: 24px !important;
          border-radius: 4px !important;
          transition: all 0.3s ease;
        }
      `}</style>
    </section>
  )
}

export default StudentFeedback
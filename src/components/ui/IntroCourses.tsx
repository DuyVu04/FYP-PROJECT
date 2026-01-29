import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Star } from 'lucide-react'

const IntroCourses = () => {
  const courses = [
    {
      title: 'Academic Writing 101',
      category: 'WRITING',
      progress: 45,
      rating: 4.8,
      image: '/Images/course1.png', // Thay bằng ảnh của bạn
    },
    {
      title: 'Advanced Conversation',
      category: 'SPEAKING',
      progress: 12,
      rating: 4.9,
      image: '/Images/course2.png',
    },
    {
      title: 'TOEFL Preparation',
      category: 'EXAM PREP',
      progress: 80,
      rating: 4.7,
      image: '/Images/course3.png',
    },
    {
      title: 'Business English',
      category: 'BUSINESS',
      progress: 0,
      rating: 4.5,
      image: '/Images/course4.png',
    },
  ]

  return (
    <section className="py-20 bg-background transition-colors duration-300">
      <div className="container mx-auto px-6">

        {/* Header Section */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Continue Your Path</h2>
            <p className="text-muted-foreground">Resume where you left off and keep the momentum going.</p>
          </div>
          <Link href="/courses" className="flex items-center gap-1 text-sm font-bold text-primary hover:opacity-80 transition-opacity">
            View All Courses <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <div key={index} className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">

              {/* Image & Category Tag */}
              <div className="relative h-40 w-full">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-2 py-1 rounded-md shadow-sm">
                  <span className="text-[10px] font-bold text-foreground tracking-widest">{course.category}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-bold text-foreground mb-4 line-clamp-1">{course.title}</h3>

                {/* Progress Bar */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-[11px] text-muted-foreground font-medium">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-1000"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < Math.floor(course.rating) ? 'fill-primary text-primary' : 'text-muted/40'}`}
                    />
                  ))}
                  <span className="text-xs font-bold text-foreground ml-1">{course.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default IntroCourses
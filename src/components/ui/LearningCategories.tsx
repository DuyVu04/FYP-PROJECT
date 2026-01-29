import React from 'react'
import { Book, HeadphoneOff, MessageSquare, PenTool } from 'lucide-react'
const LearningCategories = () => {
    const categories = [
  {
    title: 'Vocabulary',
    description: 'Expand your academic lexicon with context-rich learning modules.',
    icon: <Book className="w-6 h-6" />,
  },
  {
    title: 'Listening',
    description: 'Enhance audio comprehension through diverse linguistic environments.',
    icon: <HeadphoneOff className="w-6 h-6" />,
  },
  {
    title: 'Speaking',
    description: 'Build confidence, fluency, and perfect your tone for public speaking.',
    icon: <MessageSquare className="w-6 h-6" />,
  },
  {
    title: 'Grammar',
    description: 'Structural language mastery for precise and professional writing.',
    icon: <PenTool className="w-6 h-6" />,
  },
]
  return (
    <section className="py-20 bg-secondary/50 transition-colors duration-300">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Tailored Learning Categories
          </h2>
          <p className="text-muted-foreground">
            Focused pillars of language acquisition designed for academic rigor and everyday fluency.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div 
              key={index}
              className="p-8 bg-card border border-border rounded-2xl hover:border-primary/50 transition-all duration-300 group shadow-sm hover:shadow-md"
            >
              {/* Icon Container */}
              <div className="mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                {category.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-foreground mb-3">
                {category.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed text-muted-foreground">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LearningCategories
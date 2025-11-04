'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const propertyImages = [
  {
    url: '/placeholder.svg?height=600&width=800',
    alt: 'Private balcony pools view',
    width: 800,
    height: 600
  },
  {
    url: '/placeholder.svg?height=600&width=800',
    alt: 'Poolside terrace',
    width: 800,
    height: 600
  },
  {
    url: '/placeholder.svg?height=600&width=800',
    alt: 'Main swimming pool',
    width: 800,
    height: 600
  },
  {
    url: '/placeholder.svg?height=600&width=800',
    alt: 'Modern townhouse exterior',
    width: 800,
    height: 600
  }
]

export default function PropertyGallery() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const touchStartX = useRef(0)

  const handleNext = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % propertyImages.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const handlePrev = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + propertyImages.length) % propertyImages.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEndX = e.changedTouches[0].clientX
    const diff = touchStartX.current - touchEndX

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext()
      } else {
        handlePrev()
      }
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handlePrev()
      } else if (e.key === 'ArrowRight') {
        handleNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="relative w-full h-[600px] bg-black overflow-hidden">
      <div
        className="relative w-full h-full"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {propertyImages.map((image, index) => {
          const position = (index - currentIndex + propertyImages.length) % propertyImages.length
          const isActive = position === 0
          const isPrev = position === propertyImages.length - 1
          const isNext = position === 1

          return (
            <div
              key={index}
              className={cn(
                'absolute top-0 w-full h-full transition-all duration-500 ease-in-out',
                isActive ? 'left-0 opacity-100 z-20' : 'opacity-60',
                isPrev ? '-left-full z-10' : '',
                isNext ? 'left-full z-10' : '',
                !isActive && !isPrev && !isNext ? 'opacity-0' : ''
              )}
            >
              <Image
                src={image.url}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="object-cover w-full h-full"
                priority={isActive}
              />
            </div>
          )
        })}
      </div>

      {/* Navigation Buttons */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/20 hover:bg-black/40 text-white rounded-full"
        onClick={handlePrev}
        aria-label="Previous image"
      >
        <ChevronLeft className="h-8 w-8" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/20 hover:bg-black/40 text-white rounded-full"
        onClick={handleNext}
        aria-label="Next image"
      >
        <ChevronRight className="h-8 w-8" />
      </Button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {propertyImages.map((_, index) => (
          <button
            key={index}
            className={cn(
              'w-2 h-2 rounded-full transition-all duration-300',
              currentIndex === index ? 'bg-white w-4' : 'bg-white/50'
            )}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}


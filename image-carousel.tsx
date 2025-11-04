'use client'

import classNames from 'classnames'
import Image from 'next/image'
import * as React from 'react'
import { useCallback } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const images = [
  {
    url: '/images/contact/carousel-one.jpg',
    location: 'Los Angeles',
    address: '1234 Magnolia Avenue',
  },
  {
    url: '/images/contact/carousel-two.jpg',
    location: 'Tokyo',
    address: '2-17-14 Shibuya ku',
  },
  {
    url: '/images/contact/carousel-three.jpg',
    location: 'London',
    address: '42 Baker Street',
  },
]

export default function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [animating, setAnimating] = React.useState(false)

  const previousSlide = () =>
    useCallback(() => {
      if (animating) return
      setAnimating(true)
      setCurrentIndex((currentIndex - 1 + images.length) % images.length)
    }, [])

  const nextSlide = () =>
    useCallback(() => {
      if (animating) return
      setAnimating(true)
      setCurrentIndex((currentIndex + 1) % images.length)
    }, [])

  React.useEffect(() => {
    //ts-ignore
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') previousSlide()
      if (e.key === 'ArrowRight') nextSlide()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentIndex])
  return (
    <div className="relative w-full h-screen bg-dark">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full flex items-center gap-10 max-w-5xl aspect-[16/9]">
          {/* Navigation Buttons */}
          <button
            onClick={previousSlide}
            className="h-12 w-12 px-4 py-2 flex items-center justify-center rounded-none bg-light hover:bg-light/90"
          >
            <FaChevronLeft className="w-8 h-8 text-white" />
          </button>

          {/* Image */}
          <div className="relative w-full h-full overflow-hidden">
            <div
              className="w-full h-full transition-transform duration-700 ease-in-out flex"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              onTransitionEnd={() => setAnimating(false)}
            >
              {images.map((image, index) => (
                <div key={index} className="w-full h-full flex-shrink-0 relative">
                  <Image
                    src={image.url || '/placeholder.svg'}
                    alt={`Office in ${image.location}`}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={nextSlide}
            className="h-12 w-12 px-4 py-2 flex items-center justify-center rounded-none bg-light hover:bg-light/90"
          >
            <FaChevronRight className="w-8 h-8 text-white" />
          </button>

          {/* Location Overlay */}
          <div
            className={classNames(
              'absolute -bottom-12 !border-b-[0.5px] !border-gold left-1/2 -translate-x-1/2 z-10 bg-light/90 text-center overflow-hidden transition-opacity duration-500',
            )}
            aria-live="polite"
          >
            <div className="p-6">
              <h2 className="text-2xl font-gildaDisplay text-white mb-2">
                {images[currentIndex].location}
              </h2>
              <p className="text-gold font-barlow">{images[currentIndex].address}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

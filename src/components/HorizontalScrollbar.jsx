import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import BodyPart from './BodyPart'
import ExerciseCard from './ExerciseCard'

const HorizontalScrollbar = ({ data = [], bodyPart, setBodyPart, isBodyParts }) => {
  const scrollRef = useRef(null)

  const scroll = (direction) => {
    const distance = direction === 'left' ? -320 : 320
    scrollRef.current?.scrollBy({ left: distance, behavior: 'smooth' })
  }

  return (
    <div className="relative w-full">
      <div
        ref={scrollRef}
        className="flex gap-5 sm:gap-8 overflow-x-auto scroll-smooth py-4 px-1 no-scrollbar snap-x snap-mandatory"
      >
        {data.map((item) => {
          const key = typeof item === 'string' ? item : item.id
          return (
            <div
              key={key}
              className={`shrink-0 snap-start ${
                isBodyParts ? '' : 'w-64 sm:w-72 md:w-80'
              }`}
            >
              {isBodyParts ? (
                <BodyPart
                  item={item}
                  bodyPart={bodyPart}
                  setBodyPart={setBodyPart}
                />
              ) : (
                <ExerciseCard exercise={item} />
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-2 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => scroll('left')}
          aria-label="Scroll left"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-red-200 bg-white text-[#ff2625] shadow-sm hover:bg-[#ff2625] hover:text-white transition cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scroll('right')}
          aria-label="Scroll right"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-red-200 bg-white text-[#ff2625] shadow-sm hover:bg-[#ff2625] hover:text-white transition cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

export default HorizontalScrollbar

import { useEffect, useState } from 'react'

import { fetchExercises } from '../utils/fetchData'
import ExerciseCard from './ExerciseCard'
import Loader from './Loader'
import Pagination from './Pagination'

const EXERCISES_PER_PAGE = 9

const Exercises = ({ exercises, setExercises, bodyPart, searchQuery }) => {
  const [pagination, setPagination] = useState({ page: 1, ref: exercises })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const safeExercises = Array.isArray(exercises) ? exercises : []
  const totalPages = Math.ceil(safeExercises.length / EXERCISES_PER_PAGE)
  const currentPage = pagination.ref === exercises ? pagination.page : 1
  const indexOfLast = currentPage * EXERCISES_PER_PAGE
  const indexOfFirst = indexOfLast - EXERCISES_PER_PAGE
  const currentExercises = safeExercises.slice(indexOfFirst, indexOfLast)

  useEffect(() => {
    const controller = new AbortController()

    const loadExercises = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const data = await fetchExercises(bodyPart, 100, controller.signal)
        setExercises(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to load exercises.')
          setExercises([])
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadExercises()
    return () => controller.abort()
  }, [bodyPart, setExercises])

  const handlePageChange = (page) => {
    setPagination({ page, ref: exercises })
    document
      .getElementById('exercises')
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="exercises" className="py-10 sm:py-16 scroll-mt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-8 sm:mb-10">
        <h2 className="text-2xl sm:text-4xl font-bold text-[#3a1212]">
          Showing Results
        </h2>
        {!isLoading && !error && (
          <p className="text-sm sm:text-base text-gray-500">
            {safeExercises.length}{' '}
            {safeExercises.length === 1 ? 'exercise' : 'exercises'}
            {searchQuery
              ? ` for "${searchQuery}"`
              : bodyPart !== 'all'
              ? ` for ${bodyPart}`
              : ''}
          </p>
        )}
      </div>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-red-700"
        >
          {error}
        </div>
      ) : currentExercises.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white px-6 py-12 text-center">
          <p className="text-xl font-semibold text-[#3a1212]">
            No exercises found
          </p>
          <p className="mt-2 text-gray-500">
            Try searching for a different exercise name, target muscle, or
            equipment.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 justify-items-center">
            {currentExercises.map((exercise) => (
              <ExerciseCard key={exercise.id} exercise={exercise} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </section>
  )
}

export default Exercises

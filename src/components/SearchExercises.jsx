import { useEffect, useState } from 'react'

import { fetchBodyPartList, searchExercisesByName } from '../utils/fetchData'
import HorizontalScrollbar from './HorizontalScrollbar'
import Loader from './Loader'

const SearchExercises = ({
  setExercises,
  bodyPart,
  setBodyPart,
  setSearchQuery,
}) => {
  const [search, setSearch] = useState('')
  const [bodyParts, setBodyParts] = useState(['all'])
  const [isLoadingBodyParts, setIsLoadingBodyParts] = useState(true)
  const [isSearching, setIsSearching] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    const loadBodyParts = async () => {
      setIsLoadingBodyParts(true)
      setError(null)
      try {
        const data = await fetchBodyPartList(controller.signal)
        setBodyParts(['all', ...data])
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to load exercise categories.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingBodyParts(false)
        }
      }
    }

    loadBodyParts()
    return () => controller.abort()
  }, [])

  const handleSearch = async (e) => {
    e.preventDefault()
    const query = search.trim()
    if (!query) return

    setIsSearching(true)
    setError(null)

    try {
      const results = await searchExercisesByName(query)
      setSearchQuery?.(query)
      setExercises(results)
      setSearch('')
      document
        .getElementById('exercises')
        ?.scrollIntoView({ behavior: 'smooth' })
    } catch (err) {
      setError(err.message || 'Search failed. Please try again.')
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <section className="py-10 sm:py-14 flex flex-col items-center">
      <h2 className="text-2xl sm:text-4xl font-bold text-center text-[#3a1212] mb-8 sm:mb-10 leading-tight">
        Awesome exercises you <br className="hidden sm:block" /> should know
      </h2>

      <form
        onSubmit={handleSearch}
        className="w-full max-w-3xl flex flex-col sm:flex-row gap-3 mb-10 sm:mb-14"
      >
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search exercises (e.g. bench press, squats, biceps)..."
          aria-label="Search exercises"
          className="flex-1 w-full rounded-lg border border-gray-300 bg-white px-4 py-3.5 text-base font-medium text-[#3a1212] placeholder:text-gray-400 focus:border-[#ff2625] focus:outline-none focus:ring-2 focus:ring-[#ff2625]/20"
        />
        <button
          type="submit"
          disabled={isSearching}
          className="shrink-0 rounded-lg bg-[#ff2625] px-8 py-3.5 text-base font-semibold text-white hover:bg-[#e01e1d] disabled:opacity-60 transition cursor-pointer"
        >
          {isSearching ? 'Searching...' : 'Search'}
        </button>
      </form>

      {error && (
        <div
          role="alert"
          className="w-full max-w-3xl mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <div className="w-full">
        {isLoadingBodyParts ? (
          <Loader />
        ) : (
          <HorizontalScrollbar
            data={bodyParts}
            bodyPart={bodyPart}
            setBodyPart={setBodyPart}
            isBodyParts
          />
        )}
      </div>
    </section>
  )
}

export default SearchExercises

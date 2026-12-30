import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import {
  fetchExerciseById,
  fetchExercisesByEquipment,
  fetchExercisesByTarget,
  fetchExerciseVideos,
} from '../utils/fetchData'
import Detail from '../components/Detail'
import ExerciseVideos from '../components/ExerciseVideos'
import SimilarExercises from '../components/SimilarExercises'
import Loader from '../components/Loader'

const ExerciseDetail = () => {
  const { id } = useParams()

  const [exerciseDetail, setExerciseDetail] = useState(null)
  const [exerciseVideos, setExerciseVideos] = useState([])
  const [targetMuscleExercises, setTargetMuscleExercises] = useState([])
  const [equipmentExercises, setEquipmentExercises] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingExtras, setIsLoadingExtras] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const controller = new AbortController()

    const loadExerciseData = async () => {
      setIsLoading(true)
      setIsLoadingExtras(true)
      setError(null)
      setExerciseDetail(null)
      setExerciseVideos([])
      setTargetMuscleExercises([])
      setEquipmentExercises([])

      try {
        const detail = await fetchExerciseById(id, controller.signal)
        if (controller.signal.aborted) return

        setExerciseDetail(detail)
        setIsLoading(false)

        const [videosRes, targetRes, equipmentRes] = await Promise.allSettled([
          fetchExerciseVideos(detail.name, controller.signal),
          fetchExercisesByTarget(detail.target, 20, controller.signal),
          fetchExercisesByEquipment(detail.equipment, 20, controller.signal),
        ])

        if (controller.signal.aborted) return

        setExerciseVideos(
          videosRes.status === 'fulfilled' ? videosRes.value : []
        )
        setTargetMuscleExercises(
          targetRes.status === 'fulfilled' ? targetRes.value : []
        )
        setEquipmentExercises(
          equipmentRes.status === 'fulfilled' ? equipmentRes.value : []
        )
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to load exercise details.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
          setIsLoadingExtras(false)
        }
      }
    }

    loadExerciseData()
    return () => controller.abort()
  }, [id])

  if (isLoading) {
    return <Loader />
  }

  if (error || !exerciseDetail) {
    return (
      <section className="py-16 text-center">
        <div
          role="alert"
          className="mx-auto max-w-lg rounded-xl border border-red-200 bg-red-50 px-6 py-8 text-red-700"
        >
          <p className="text-xl font-bold">Could not load exercise</p>
          <p className="mt-2 text-sm">
            {error || 'Exercise details are unavailable.'}
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#ff2625] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#e01e1d] transition"
          >
            Back to Home
          </Link>
        </div>
      </section>
    )
  }

  return (
    <div className="py-6 sm:py-10">
      <Detail exerciseDetail={exerciseDetail} />
      <ExerciseVideos
        exerciseVideos={exerciseVideos}
        name={exerciseDetail.name}
        isLoading={isLoadingExtras}
      />
      <SimilarExercises
        targetMuscleExercises={targetMuscleExercises}
        equipmentExercises={equipmentExercises}
        isLoading={isLoadingExtras}
      />
    </div>
  )
}

export default ExerciseDetail

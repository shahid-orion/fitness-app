import HorizontalScrollbar from './HorizontalScrollbar'
import Loader from './Loader'

const SimilarExercises = ({
  targetMuscleExercises = [],
  equipmentExercises = [],
  isLoading,
}) => {
  return (
    <section className="mt-14 sm:mt-20">
      <div>
        <h2 className="text-2xl sm:text-4xl font-bold text-[#3a1212] mb-6">
          Exercises that target the same muscle group
        </h2>
        {isLoading ? (
          <Loader />
        ) : targetMuscleExercises.length > 0 ? (
          <HorizontalScrollbar data={targetMuscleExercises} />
        ) : (
          <p className="text-gray-500">No similar exercises found.</p>
        )}
      </div>

      <div className="mt-14 sm:mt-16">
        <h2 className="text-2xl sm:text-4xl font-bold text-[#3a1212] mb-6">
          Exercises that use the same equipment
        </h2>
        {isLoading ? (
          <Loader />
        ) : equipmentExercises.length > 0 ? (
          <HorizontalScrollbar data={equipmentExercises} />
        ) : (
          <p className="text-gray-500">No similar exercises found.</p>
        )}
      </div>
    </section>
  )
}

export default SimilarExercises

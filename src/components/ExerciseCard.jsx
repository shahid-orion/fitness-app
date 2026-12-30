import { Link } from 'react-router-dom'

const ExerciseCard = ({ exercise }) => {
  return (
    <Link
      to={`/exercise/${exercise.id}`}
      className="w-full max-w-sm min-h-[24rem] bg-white border-t-4 border-[#ff2625] rounded-bl-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition flex flex-col overflow-hidden"
    >
      <div className="w-full h-64 bg-white flex items-center justify-center p-3">
        <img
          src={exercise.gifUrl}
          alt={exercise.name}
          loading="lazy"
          className="w-full h-full object-contain"
        />
      </div>

      <div className="flex flex-col flex-1 gap-3 px-5 pb-5 pt-2">
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center rounded-full bg-[#ffa9a9] px-3 py-1 text-xs font-semibold text-white capitalize">
            {exercise.bodyPart}
          </span>
          <span className="inline-flex items-center rounded-full bg-[#fcc757] px-3 py-1 text-xs font-semibold text-white capitalize">
            {exercise.target}
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#3a1212] capitalize leading-snug">
          {exercise.name}
        </h3>
      </div>
    </Link>
  )
}

export default ExerciseCard

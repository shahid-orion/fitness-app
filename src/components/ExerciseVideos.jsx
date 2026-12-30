import Loader from './Loader'

const ExerciseVideos = ({ exerciseVideos = [], name, isLoading }) => {
  return (
    <section className="mt-14 sm:mt-20">
      <h2 className="text-2xl sm:text-4xl font-bold text-[#3a1212] mb-8">
        Watch{' '}
        <span className="text-[#ff2625] capitalize">{name}</span> exercise
        videos
      </h2>

      {isLoading ? (
        <Loader />
      ) : exerciseVideos.length === 0 ? (
        <p className="text-gray-500 text-base sm:text-lg">
          No related videos found right now.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {exerciseVideos.slice(0, 6).map((video) => (
            <a
              key={video.videoId}
              href={`https://www.youtube.com/watch?v=${encodeURIComponent(
                video.videoId
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-3 rounded-xl bg-white p-3 shadow-sm hover:shadow-md hover:-translate-y-1 transition"
            >
              <div className="w-full overflow-hidden rounded-lg bg-gray-100">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  loading="lazy"
                  className="w-full aspect-video object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="flex flex-col gap-1 px-1 pb-1">
                <h3 className="text-base sm:text-lg font-semibold text-[#3a1212] group-hover:text-[#ff2625] transition line-clamp-2">
                  {video.title}
                </h3>
                {video.channelName && (
                  <p className="text-sm text-gray-500">{video.channelName}</p>
                )}
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  )
}

export default ExerciseVideos

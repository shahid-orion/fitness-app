import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center py-24 px-4">
      <p className="text-7xl font-bold text-[#ff2625]">404</p>
      <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-[#3a1212]">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-gray-600 text-lg">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center justify-center rounded-lg bg-[#ff2625] px-6 py-3 text-white font-semibold hover:bg-[#e01e1d] transition"
      >
        Back to Home
      </Link>
    </section>
  )
}

export default NotFound

import { Link, useLocation, useNavigate } from 'react-router-dom'

import Logo from '../assets/images/Logo.png'

const Navbar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  const handleExercisesClick = (e) => {
    e.preventDefault()
    if (isHome) {
      document
        .getElementById('exercises')
        ?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/', { state: { scrollToExercises: true } })
    }
  }

  return (
    <header className="w-full">
      <nav
        aria-label="Primary navigation"
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex items-center justify-between sm:justify-start sm:gap-20"
      >
        <Link to="/" className="shrink-0" aria-label="Fitness Club Home">
          <img
            src={Logo}
            alt="Fitness Club logo"
            className="w-11 h-11 sm:w-12 sm:h-12 object-contain"
          />
        </Link>

        <div className="flex items-center gap-6 sm:gap-10 text-lg sm:text-xl font-medium">
          <Link
            to="/"
            className={`pb-1 transition border-b-[3px] ${
              isHome
                ? 'border-[#ff2625] text-[#3a1212]'
                : 'border-transparent text-[#3a1212]/80 hover:text-[#ff2625]'
            }`}
          >
            Home
          </Link>
          <a
            href="#exercises"
            onClick={handleExercisesClick}
            className="pb-1 border-b-[3px] border-transparent text-[#3a1212]/80 hover:text-[#ff2625] transition"
          >
            Exercises
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar

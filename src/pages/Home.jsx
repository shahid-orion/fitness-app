import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import HeroBanner from '../components/HeroBanner'
import SearchExercises from '../components/SearchExercises'
import Exercises from '../components/Exercises'

const Home = () => {
  const [bodyPart, setBodyPart] = useState('all')
  const [exercises, setExercises] = useState([])
  const [searchQuery, setSearchQuery] = useState('')

  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (location.state?.scrollToExercises) {
      document
        .getElementById('exercises')
        ?.scrollIntoView({ behavior: 'smooth' })
      navigate(location.pathname, { replace: true, state: {} })
    }
  }, [location, navigate])

  const handleSelectBodyPart = (part) => {
    setSearchQuery('')
    setBodyPart(part)
  }

  return (
    <>
      <HeroBanner />
      <SearchExercises
        setExercises={setExercises}
        bodyPart={bodyPart}
        setBodyPart={handleSelectBodyPart}
        setSearchQuery={setSearchQuery}
      />
      <Exercises
        exercises={exercises}
        setExercises={setExercises}
        bodyPart={bodyPart}
        searchQuery={searchQuery}
      />
    </>
  )
}

export default Home

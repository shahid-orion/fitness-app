import Icon from '../assets/icons/gym.png'

const BodyPart = ({ item, bodyPart, setBodyPart }) => {
  const isActive = bodyPart === item

  const handleClick = () => {
    setBodyPart(item)
    document
      .getElementById('exercises')
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isActive}
      className={`w-44 h-44 sm:w-56 sm:h-56 bg-white rounded-bl-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition flex flex-col items-center justify-center gap-6 sm:gap-8 cursor-pointer border-t-4 ${
        isActive ? 'border-[#ff2625]' : 'border-transparent'
      }`}
    >
      <img
        src={Icon}
        alt=""
        className="w-9 h-9 sm:w-10 sm:h-10 object-contain"
      />
      <span className="text-lg sm:text-xl font-bold text-[#3a1212] capitalize">
        {item}
      </span>
    </button>
  )
}

export default BodyPart

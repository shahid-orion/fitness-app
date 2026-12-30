import Logo from '../assets/images/Logo-1.png'

const Footer = () => {
  return (
    <footer className="mt-20 bg-[#fff2f4] border-t border-red-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col items-center gap-5 text-center">
        <img
          src={Logo}
          alt="Fitness Club"
          className="h-10 w-auto object-contain"
        />
        <p className="text-base sm:text-lg text-[#3a1212]/80">
          Built with passion for learning &mdash; inspired by @JavaScript
          Mastery
        </p>
      </div>
    </footer>
  )
}

export default Footer

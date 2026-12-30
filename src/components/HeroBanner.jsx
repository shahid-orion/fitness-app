import HeroBannerImage from '../assets/images/banner.png'

const HeroBanner = () => {
  return (
    <section className="relative py-6 sm:py-10 lg:pt-12 lg:pb-6 lg:min-h-[540px]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="relative z-10 lg:col-span-6 flex flex-col items-start">
          <p className="text-[#ff2625] font-semibold text-base sm:text-lg tracking-wider uppercase">
            Fitness Club
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.08] text-[#3a1212]">
            Sweat, Smile <br className="hidden sm:block" /> and Repeat!
          </h1>

          <p className="mt-4 max-w-md text-lg leading-relaxed text-gray-600">
            Check out the most effective exercises tailored to your goals.
          </p>

          <a
            href="#exercises"
            className="mt-7 inline-flex items-center justify-center rounded-lg bg-[#ff2625] px-7 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-[#e01e1d] hover:shadow-md transition"
          >
            Explore Exercises
          </a>

          <p
            aria-hidden="true"
            className="hidden lg:block select-none pointer-events-none mt-12 font-bold uppercase tracking-[0.1em] text-[#ff2625]/[0.12] leading-none text-[56px] xl:text-[80px] whitespace-nowrap"
          >
            Exercise
          </p>
        </div>

        <div className="lg:col-span-6 w-full flex justify-center lg:justify-end">
          <img
            src={HeroBannerImage}
            alt="Woman performing a fitness workout"
            className="h-[360px] sm:h-[440px] lg:h-[580px] xl:h-[610px] w-auto max-w-full rounded-bl-[72px] rounded-tr-3xl lg:rounded-tr-none lg:absolute lg:right-0 lg:-top-[92px] object-contain shadow-lg"
          />
        </div>
      </div>
    </section>
  )
}

export default HeroBanner

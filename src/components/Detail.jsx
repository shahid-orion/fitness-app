import BodyPartImage from '../assets/icons/body-part.png'
import TargetImage from '../assets/icons/target.png'
import EquipmentImage from '../assets/icons/equipment.png'
import Loader from './Loader'

const Detail = ({ exerciseDetail }) => {
  if (!exerciseDetail || !exerciseDetail.name) {
    return <Loader />
  }

  const { bodyPart, gifUrl, name, target, equipment } = exerciseDetail

  const extraDetail = [
    {
      label: 'Body part',
      icon: BodyPartImage,
      value: bodyPart,
    },
    {
      label: 'Target muscle',
      icon: TargetImage,
      value: target,
    },
    {
      label: 'Equipment',
      icon: EquipmentImage,
      value: equipment,
    },
  ]

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center py-6 sm:py-10">
      <div className="w-full flex items-center justify-center bg-white rounded-2xl shadow-sm p-4 sm:p-6">
        <img
          src={gifUrl}
          alt={name}
          loading="lazy"
          className="w-full max-w-lg aspect-square object-contain"
        />
      </div>

      <div className="flex flex-col gap-6 sm:gap-8">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold capitalize text-[#3a1212] leading-tight">
          {name}
        </h1>

        <p className="text-lg sm:text-xl leading-relaxed text-gray-600">
          The <span className="capitalize font-semibold text-[#3a1212]">{name}</span>{' '}
          is one of the best exercises to target your{' '}
          <span className="capitalize font-semibold text-[#3a1212]">{target}</span>.
          Try doing it 3&ndash;4 times a week for best results.
        </p>

        <div className="flex flex-col gap-5">
          {extraDetail.map((item) => (
            <div key={item.label} className="flex items-center gap-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#fff2db] flex items-center justify-center shrink-0">
                <img
                  src={item.icon}
                  alt={item.label}
                  className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
                  {item.label}
                </p>
                <p className="text-xl sm:text-2xl font-medium capitalize text-[#3a1212]">
                  {item.value || 'N/A'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Detail

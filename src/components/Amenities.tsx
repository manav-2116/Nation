import amenitiesImg from '../assets/Amenities.png'

export default function Amenities() {
  return (
    <section className="w-full">
      <img
        src={amenitiesImg}
        alt="Amenities"
        className="w-full block"
        style={{ display: 'block' }}
      />
    </section>
  )
}

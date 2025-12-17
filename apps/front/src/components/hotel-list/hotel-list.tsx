import { orpc } from "@/utils/orpc"
import { useQuery } from "@tanstack/react-query"
import "./hotel-list.scss"

export const HotelList = () => {
  const hotels = useQuery(orpc.hotel.getAll.queryOptions())

  console.log(hotels.data)
  return (
    <section className="hotel__list">
      {hotels.data?.map((hotel) => (
        <article key={hotel.id} className="hotel__item">
          <img src={hotel.pictureId} alt={hotel.name} />
          <div className="hotel__info">
            <div className="hotel__title">
              <h2>
                {hotel.name}{" "}
                {Array.from({ length: hotel.stars }).map(() => "*")}
              </h2>
              {hotel.rating && (
                <span className="hotel__review">
                  <span>{hotel.rating}</span> ({hotel.reviewCount})
                </span>
              )}
            </div>
            <p>{hotel.preview}</p>
            <div className="hotel__prices">
              <span className="hotel__discountPrice">
                {hotel.discountPrice}€
              </span>
              <span className="hotel__price">{hotel.price}€</span>
              <span className="hotel__discountPercentage">
                -{hotel.discountPercentage}%
              </span>
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}

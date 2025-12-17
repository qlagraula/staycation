import { orpc } from "@/utils/orpc"
import { useQuery } from "@tanstack/react-query"
import "./hotel-list.scss"

export const HotelList = () => {
  const hotels = useQuery(orpc.hotel.getAll.queryOptions())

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
          </div>
        </article>
      ))}
    </section>
  )
}

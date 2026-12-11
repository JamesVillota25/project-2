import { useState } from 'react'
import { ArrowUpRight, Heart, MapPin, BedDouble, ShowerHead } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatPeso, type Room } from '../data/rooms'

export function RoomCard({ room }: { room: Room }) {
  const [saved, setSaved] = useState(false)

  return (
    <article className="room-card">
      <div className="room-image-wrap">
        <img
          className="room-image"
          src={room.image}
          alt={room.imageAlt}
          loading="lazy"
        />
        <span className="room-category">{room.category}</span>
        <button
          className={`save-room${saved ? ' save-room-active' : ''}`}
          type="button"
          aria-label={saved ? `Remove ${room.title} from saved rooms` : `Save ${room.title}`}
          aria-pressed={saved}
          onClick={() => setSaved((isSaved) => !isSaved)}
        >
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="room-card-content">
        <div className="room-title-line">
          <h3>{room.title}</h3>
          <span className="room-price">
            {formatPeso(room.monthlyRent)}
            <small>/mo</small>
          </span>
        </div>
        <p className="room-location">
          <MapPin size={15} aria-hidden="true" />
          {room.location}
        </p>
        <div className="room-facts">
          <span><BedDouble size={15} aria-hidden="true" /> {room.bedrooms} bed</span>
          <span><ShowerHead size={15} aria-hidden="true" /> {room.bathrooms} bath</span>
        </div>
        <div className="room-card-footer">
          <div className="amenity-list">
            {room.amenities.slice(0, 2).map((amenity) => (
              <span className="amenity-tag" key={amenity}>{amenity}</span>
            ))}
          </div>
          <Link
            className="room-details-link"
            to={`/register?room=${encodeURIComponent(room.id)}`}
            aria-label={`Ask about ${room.title}`}
          >
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  )
}

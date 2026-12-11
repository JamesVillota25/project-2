import { useMemo, useState, type FormEvent } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { RoomCard } from '../components/RoomCard'
import { rooms } from '../data/rooms'

const categories = ['All rooms', 'Private room', 'Shared room', 'Studio'] as const
type CategoryFilter = (typeof categories)[number]

export function RoomsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [category, setCategory] = useState<CategoryFilter>('All rooms')
  const [maxPrice, setMaxPrice] = useState('any')
  const [sortOrder, setSortOrder] = useState('recommended')

  const visibleRooms = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const filtered = rooms.filter((room) => {
      const matchesQuery =
        !normalizedQuery ||
        `${room.title} ${room.location} ${room.city} ${room.amenities.join(' ')}`
          .toLowerCase()
          .includes(normalizedQuery)
      const matchesCategory =
        category === 'All rooms' || room.category === category
      const matchesPrice = maxPrice === 'any' || room.monthlyRent <= Number(maxPrice)
      return matchesQuery && matchesCategory && matchesPrice
    })

    if (sortOrder === 'price-low') {
      return [...filtered].sort((a, b) => a.monthlyRent - b.monthlyRent)
    }
    if (sortOrder === 'price-high') {
      return [...filtered].sort((a, b) => b.monthlyRent - a.monthlyRent)
    }
    return filtered
  }, [category, maxPrice, query, sortOrder])

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedQuery = query.trim()
    if (trimmedQuery) {
      setSearchParams({ q: trimmedQuery })
    } else {
      setSearchParams({})
    }
  }

  function clearFilters() {
    setQuery('')
    setCategory('All rooms')
    setMaxPrice('any')
    setSortOrder('recommended')
    setSearchParams({})
  }

  return (
    <div className="browse-page">
      <section className="browse-heading">
        <span className="eyebrow">Find your place</span>
        <h1>Room to make it yours.</h1>
        <p>Browse thoughtfully selected rooms around Metro Manila.</p>
        <form className="browse-search" onSubmit={submitSearch}>
          <Search size={19} aria-hidden="true" />
          <input
            aria-label="Search rooms by location or amenity"
            placeholder="Search a city, neighborhood, or amenity"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              className="clear-search"
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQuery('')
                setSearchParams({})
              }}
            >
              <X size={17} />
            </button>
          )}
          <button className="button button-primary" type="submit">Search</button>
        </form>
      </section>

      <section className="browse-content" aria-labelledby="browse-results-title">
        <div className="browse-toolbar">
          <div className="category-filters" aria-label="Filter by room type">
            {categories.map((item) => (
              <button
                className={`filter-chip${category === item ? ' filter-chip-active' : ''}`}
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="sort-controls">
            <label className="price-filter">
              <SlidersHorizontal size={16} aria-hidden="true" />
              <span className="sr-only">Maximum monthly rent</span>
              <select value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)}>
                <option value="any">Any budget</option>
                <option value="10000">Up to ₱10,000</option>
                <option value="15000">Up to ₱15,000</option>
                <option value="20000">Up to ₱20,000</option>
              </select>
            </label>
            <label className="sort-select">
              <span className="sr-only">Sort rooms</span>
              <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </label>
          </div>
        </div>

        <div className="results-caption">
          <h2 id="browse-results-title">{visibleRooms.length} rooms to explore</h2>
          {(query || category !== 'All rooms' || maxPrice !== 'any') && (
            <button className="reset-filters" type="button" onClick={clearFilters}>
              Clear filters <X size={14} />
            </button>
          )}
        </div>

        {visibleRooms.length > 0 ? (
          <div className="room-grid">
            {visibleRooms.map((room) => <RoomCard key={room.id} room={room} />)}
          </div>
        ) : (
          <div className="empty-results">
            <span className="empty-icon"><Search size={22} /></span>
            <h3>No rooms found just yet</h3>
            <p>Try a different neighborhood or loosen your filters.</p>
            <button className="button button-outline" type="button" onClick={clearFilters}>
              Clear all filters
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

import { ArrowRight, BadgeCheck, Search, ShieldCheck, Sparkles } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import type { FormEvent } from 'react'
import { RoomCard } from '../components/RoomCard'
import { rooms } from '../data/rooms'

export function LandingPage() {
  const navigate = useNavigate()
  const featuredRooms = rooms.filter((room) => room.featured)

  function searchRooms(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const location = String(formData.get('location') ?? '').trim()
    navigate(`/rooms${location ? `?q=${encodeURIComponent(location)}` : ''}`)
  }

  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={14} /> A better way to find your next room</span>
          <h1>Find a place to call <span>your own.</span></h1>
          <p className="hero-description">
            Thoughtful rooms, welcoming homes, and a simpler way to settle into
            the city you love.
          </p>
          <form className="hero-search" onSubmit={searchRooms}>
            <label className="search-field">
              <span className="search-icon"><Search size={19} /></span>
              <span className="search-field-copy">
                <span className="search-label">Location</span>
                <input
                  aria-label="Search by city or neighborhood"
                  name="location"
                  placeholder="e.g. Makati or QC"
                />
              </span>
            </label>
            <button className="button button-primary search-submit" type="submit">
              Search rooms <ArrowRight size={17} />
            </button>
          </form>
          <div className="hero-proof">
            <span><BadgeCheck size={17} /> Listings reviewed by our team</span>
            <span><ShieldCheck size={17} /> No pressure, just good places</span>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90"
            alt="Warm, sunlit apartment living room"
          />
          <div className="hero-note">
            <span className="hero-note-icon"><BadgeCheck size={17} /></span>
            <span><strong>Good spaces,</strong><small>thoughtfully found</small></span>
          </div>
          <div className="hero-caption">A little more room to feel at home.</div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Habi Homes benefits">
        <div><span className="trust-number">01</span><span><strong>Places with care</strong><small>Listings made for real life</small></span></div>
        <div><span className="trust-number">02</span><span><strong>Clear monthly prices</strong><small>Know what to expect upfront</small></span></div>
        <div><span className="trust-number">03</span><span><strong>A simpler start</strong><small>One easy way to enquire</small></span></div>
      </section>

      <section className="section featured-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A few places to begin</span>
            <h2>Rooms worth coming home to</h2>
            <p>Explore welcoming spaces in neighborhoods around Metro Manila.</p>
          </div>
          <Link className="text-link" to="/rooms">See all rooms <ArrowRight size={16} /></Link>
        </div>
        <div className="room-grid">
          {featuredRooms.map((room) => <RoomCard key={room.id} room={room} />)}
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="how-intro">
          <span className="eyebrow">A move made easier</span>
          <h2>Your next chapter, in three simple steps.</h2>
          <p>Finding a room should feel exciting, not overwhelming. We keep the process clear from the first search.</p>
          <Link className="button button-light" to="/rooms">Start exploring <ArrowRight size={16} /></Link>
        </div>
        <div className="steps-list">
          <article className="step-card">
            <span className="step-number">01</span>
            <div><h3>Find your fit</h3><p>Browse rooms by neighborhood, price, and the details that matter to you.</p></div>
          </article>
          <article className="step-card">
            <span className="step-number">02</span>
            <div><h3>Make an enquiry</h3><p>Create an applicant profile and tell us which space caught your eye.</p></div>
          </article>
          <article className="step-card">
            <span className="step-number">03</span>
            <div><h3>Feel at home</h3><p>Connect with the property team and take the next step at your own pace.</p></div>
          </article>
        </div>
      </section>

    </>
  )
}

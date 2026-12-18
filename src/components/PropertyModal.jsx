import { useEffect, useState } from 'react';
import { X, BedDouble, Bath, Maximize } from 'lucide-react';

export default function PropertyModal({ property, onClose, onSubmitInquiry }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (!property) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [property, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setName('');
    setPhone('');
    onSubmitInquiry(property.title);
  };

  return (
    <div
      className={`modal-backdrop ${property ? 'open' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {property && (
        <div className="modal-content">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="modal-close"
          >
            <X size={20} />
          </button>

          <div className="modal-grid">
            <div className="modal-media">
              <img
                src={property.image}
                alt={property.title}
                className="modal-media__img"
              />
              <div className="modal-media__price">{property.priceLabel}</div>
            </div>

            <div className="modal-body">
              <div>
                <span className="modal-eyebrow">
                  {property.type} • {property.location}
                </span>
                <h3 className="modal-title">{property.title}</h3>
                <p className="modal-desc">{property.description}</p>

                <div className="modal-specs">
                  <span>
                    <BedDouble size={16} className="icon-gold" /> {property.beds}{' '}
                    Beds
                  </span>
                  <span>
                    <Bath size={16} className="icon-gold" /> {property.baths}{' '}
                    Baths
                  </span>
                  <span>
                    <Maximize size={16} className="icon-gold" /> {property.sqft}
                  </span>
                </div>

                <h4 className="modal-amenities-head">Key Amenities</h4>
                <div className="modal-amenities">
                  {property.amenities.map((a) => (
                    <span key={a} className="amenity-chip">
                      {a}
                    </span>
                  ))}
                </div>

                <div className="agent-box">
                  <div>
                    <p className="agent-box__name">{property.agent.name}</p>
                    <p className="agent-box__role">{property.agent.role}</p>
                  </div>
                  <a
                    href={`tel:${property.agent.phone}`}
                    className="agent-box__phone"
                  >
                    {property.agent.phone}
                  </a>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="modal-form">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="modal-input"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="modal-input"
                />
                <button type="submit" className="btn btn--gold modal-submit">
                  Book Private Viewing
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from 'react'
import { MARQUEE_CLIENTS } from '../data/homeSectionsData.js'

const REPEATED_CLIENTS = [...MARQUEE_CLIENTS, ...MARQUEE_CLIENTS]

export default function MarqueeClients() {
  const [selectedClient, setSelectedClient] = useState(MARQUEE_CLIENTS[0])

  return (
    <section
      id="clients"
      className="ms-sec ms-sec--dark"
      aria-label="Trusted Partnerships"
    >
      <div className="ms-container">
        <div className="ms-sec-head">
          <div className="ms-sec-head-copy">
            <span className="ms-sec-eyebrow">TRUSTED PARTNERSHIPS</span>
            <h2 className="ms-sec-title">
              Good relationships. Lasting impressions.
            </h2>
            <p className="ms-sec-desc">
              Working alongside hospitality brands to shape perceptions, create
              experiences and build lasting connections.
            </p>
          </div>
        </div>
      </div>

      <div className="ms-marquee-wrap">
        <div className="ms-marquee-track">
          {REPEATED_CLIENTS.map((client, idx) => (
            <button
              key={`${client.name}-${idx}`}
              type="button"
              aria-label={client.name}
              className={`ms-client-item ${
                selectedClient.name === client.name ? 'is-selected' : ''
              }`}
              onClick={() => setSelectedClient(client)}
            >
              <img
                src={client.logo}
                alt={client.name}
                className={`ms-client-logo ${client.darkBg ? 'is-dark-bg' : ''}`}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="ms-container">
        <p className="ms-client-note">
          <strong>{selectedClient.name}</strong> — {selectedClient.note}
        </p>
      </div>
    </section>
  )
}

import {
  MapPin,
  Clock3,
  ArrowUpRight,
  Navigation,
  Mail,
} from "lucide-react";

const address =
  "34-S Main Boulevard, Block K, Gulberg II, Lahore, 54660, Pakistan";

const mapQuery = encodeURIComponent(
  `DevCore System, ${address}`
);

const mapUrl =
  `https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`;

const directionsUrl =
  `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

export default function OfficeLocation() {
  return (
    <section className="dc-location">

      <div className="dc-location-container">

        <div className="dc-location-heading">

          <div>
            <div className="dccn-label">
              <i /> OUR HEADQUARTERS
            </div>

            <h2>
              Find us in <span>Lahore.</span>
            </h2>

            <p>
              Locally established. Globally connected.
            </p>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="dc-location-directions"
          >
            <Navigation size={17} />
            Get Directions
            <ArrowUpRight size={15} />
          </a>

        </div>

        <div className="dc-location-grid">

          <div className="dc-location-map">

            <iframe
              src={mapUrl}
              title="DevCore System office location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

          </div>

          <div className="dc-location-details">

            <div className="dc-location-status">
              <span /> LAHORE HEADQUARTERS
            </div>

            <h3>DevCore System</h3>

            <div className="dc-location-item">

              <MapPin size={20} />

              <div>
                <strong>Office Address</strong>
                <p>{address}</p>
              </div>

            </div>

            <div className="dc-location-item">

              <Clock3 size={20} />

              <div>
                <strong>Business Hours</strong>
                <p>Monday – Friday</p>
                <p>9:00 AM – 5:00 PM (PKT)</p>
              </div>

            </div>

            <div className="dc-location-item">

              <Mail size={20} />

              <div>
                <strong>Email Address</strong>

                <a href="mailto:info.devcoresys@gmail.com">
                  info.devcoresys@gmail.com
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
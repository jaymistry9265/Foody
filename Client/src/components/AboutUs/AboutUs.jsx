import React from 'react';
import { useSelector } from 'react-redux';
import './AboutUs.css';

const AboutUs = () => {
  const { info } = useSelector((state) => state.about);

  return (
    <div className="about-wrapper">
      <h1>About Taste Haven</h1>

      <section>
        <p>{info.intro}</p>
        <p className="mission">{info.mission}</p>
      </section>

      <section>
        <h2>Cuisines We Serve</h2>
        <ul className="cuisine-list">
          {info.cuisines.map((cuisine, i) => (
            <li key={i}>{cuisine}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Signature Dishes</h2>
        <div className="dish-grid">
          {info.signatureDishes.map((dish, i) => (
            <div className="dish-card" key={i}>
              <img src={dish.image} alt={dish.name} />
              <h4>{dish.name}</h4>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Ambience</h2>
        <p>{info.ambience.description}</p>
        <div className="ambience-images">
          {info.ambience.images.map((img, i) => (
            <img key={i} src={img} alt={`Ambience ${i}`} />
          ))}
        </div>
      </section>

      <section>
        <h2>Hygiene</h2>
        <p>{info.hygiene}</p>
      </section>

      <section>
        <h2>Delivery & Takeaway</h2>
        <p>{info.delivery}</p>
      </section>

      <section>
        <h2>Meet Our Chefs</h2>
        <div className="chef-cards">
          {info.chefs.map((chef, i) => (
            <div className="chef-card" key={i}>
              <img src={chef.image} alt={chef.name} />
              <h4>{chef.name}</h4>
              <p>{chef.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="team-section">
        <h2>Team</h2>
        <ul>
          {info.team.map((member, i) => (
            <li key={i}><strong>{member.name}</strong> - {member.role}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Testimonials</h2>
        <div className="testimonial-cards">
          {info.testimonials.map((review, i) => (
            <div className="testimonial-card" key={i}>
              <img src={review.image} alt={review.name} />
              <p>"{review.feedback}"</p>
              <h5>- {review.name}</h5>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Gallery</h2>
        <div className="gallery-images">
          {info.gallery.map((img, i) => (
            <img key={i} src={img} alt={`Gallery ${i}`} />
          ))}
        </div>
      </section>

      <section className="stats">
        <div>
          <h3>{info.stats.mealsServed}</h3>
          <p>Meals Served</p>
        </div>
        <div>
          <h3>{info.stats.customers}</h3>
          <p>Happy Customers</p>
        </div>
        <div>
          <h3>{info.stats.cities}</h3>
          <p>Cities Reached</p>
        </div>
      </section>

      <section className="location-section">
        <h2>Location</h2>
        <p>{info.location.address}</p>
        <div dangerouslySetInnerHTML={{ __html: info.location.mapEmbed }} />
      </section>

      <section className="reservation-section">
        <p>📞 Call us at <strong>+91 98765 43210</strong> to reserve a table or place a catering order.</p>
      </section>
    </div>
  );
};

export default AboutUs;

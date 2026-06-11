import React from 'react'
import { Navbar } from './Navbar'
import ServiceCard from './Servicecard'
import Footer from './Footer'

const Viewmoreevents = () => (
  <>
    <Navbar />
    <section className="moreevents-section">
      <div className="moreevents-header">
        <h1 className="moreevents-title">Our Special Services</h1>
        <p className="moreevents-desc">From classic to enchanting, we handle every detail.</p>
      </div>

      <div className="moreevents-grid">

        <div className="moreevents-card">
          <ServiceCard
            icon="🚗"
            title="Wedding Cars"
            description="Arrive in style with our fleet of luxury vehicles and chauffeurs."
            // images={[
            //   'https://images.unsplash.com/photo-1523371696700-91e21249c0ed?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170',
            //   'https://images.unsplash.com/photo-1636491059914-9b40ced00bdf?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=815',
            //   'https://images.unsplash.com/photo-1747441437186-2512eb107168?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1171'
            // ]}
          />
        </div>

        <div className="moreevents-card">
          <ServiceCard
            icon="👗"
            title="Bridal Costumes"
            description="Exclusive designer collections to make your big day unforgettable."
            // images={[
            //   'https://images.unsplash.com/photo-1599142296733-1c1f2073e6de?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=687',
            //   'https://images.unsplash.com/photo-1585241920473-b472eb9ffbae?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1974',
            //   'https://images.unsplash.com/photo-1580421383958-5a3c06575a5b?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=687'
            // ]}
          />
        </div>

        <div className="moreevents-card">
          <ServiceCard
            icon="🎊"
            title="Wedding Decorations"
            description="Transform your venue with curated themes and elegant installations."
            // images={[
            //   'https://images.unsplash.com/photo-1629744418692-345355518e78?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170',
            //   'https://images.unsplash.com/photo-1738225734899-30852be7e396?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1074',
            //   'https://images.unsplash.com/photo-1526092817387-8f07b2904e48?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170'
            // ]}
          />
        </div>

        <div className="moreevents-card">
          <ServiceCard
            icon="🎼"
            title="Music Band"
            description="Live bands and DJs to create the perfect atmosphere."
            // images={[
            //   'https://images.unsplash.com/photo-1718946918946-f4fa72f6abec?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1162',
            //   'https://images.unsplash.com/photo-1545224144-b38cd309ef69?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=687',
            //   'https://images.unsplash.com/photo-1593167751520-95a058b903c2?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170'
            // ]}
          />
        </div>

        <div className="moreevents-card">
          <ServiceCard
            icon="🩰"
            title="Dance Troops"
            description="Captivating performances to entertain and wow your guests."
            // images={[
            //   'https://images.unsplash.com/photo-1604954055722-7f80571fbfc3?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1169',
            //   'https://images.unsplash.com/photo-1621976360623-004223992275?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1128',
            //   'https://images.unsplash.com/photo-1550026593-cb89847b168d?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170'
            // ]}
          />
        </div>

        <div className="moreevents-card">
          <ServiceCard
            icon="🤵"
            title="Suits"
            description="Tailored suits and groom styling for a sophisticated look."
            // images={[
            //   'https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1171',
            //   'https://images.unsplash.com/photo-1600091166971-7f9faad6c1e2?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=687',
            //   'https://images.unsplash.com/photo-1498712938623-d2bee166c195?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170'
            // ]}
          />
        </div>

      </div>
    </section>
    <Footer />
  </>
)

export default Viewmoreevents

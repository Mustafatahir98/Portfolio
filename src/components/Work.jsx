import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { FiArrowUpRight, FiArrowLeft, FiArrowRight, FiPlay, FiMaximize2, FiX } from 'react-icons/fi';
import proj1 from '../assets/proj1.jpg';
import proj3 from '../assets/proj3.jpg';
import proj5 from '../assets/proj5.jpg';
import proj6 from '../assets/proj6.jpg';
import proj8 from '../assets/proj8.PNG';
import proj9 from '../assets/entity.png';
import proj10 from '../assets/proj9.jpg';
import proj11 from '../assets/proj11.jpg';
import proj12 from '../assets/proj12.png';
import proj13 from '../assets/proj13.jpg';
import proj14 from '../assets/proj14.jpg';
import proj15 from '../assets/proj15.jpg';
import proj16 from '../assets/proj16.PNG';
import proj17 from '../assets/proj17.PNG';
import proj18 from '../assets/proj18.PNG';
import proj19 from '../assets/proj19.PNG';
import proj20 from '../assets/proj20.PNG';
import proj21 from '../assets/proj21.PNG';
import proj22 from '../assets/proj22.PNG';
import proj23 from '../assets/proj23.png';
import proj24 from '../assets/proj24.png';
import proj25 from '../assets/proj25.png';
import proj26 from '../assets/proj26.png';
import proj27 from '../assets/proj27.png';
import proj28 from '../assets/proj28.png';
import proj29 from '../assets/proj29.png';
import proj30 from '../assets/proj30.png';

import stratskye from '../assets/stratskye.webp';
import whatTheTruck from '../assets/what-the-truck.webp';
import zenylitics from '../assets/zenylitics.webp';
import tasq from '../assets/tasq.webp';
import saltyTeeBox from '../assets/salty-tee-box.webp';
import rotaryHospitality from '../assets/rotary-hospitality.webp';
import milhousingNetwork from '../assets/milhousing-network.webp';
import m1PerformanceGroup from '../assets/m1-performance-group.webp';
import theAcctaxCompany from '../assets/the-acctax-company.webp';

import stratskyeVideo from '../assets/stratskye-preview.mp4';
import rotaryVideo from '../assets/rotary-preview.mp4';
import milhousingVideo from '../assets/milhousing-preview.mp4';
import m1Video from '../assets/m1-preview.mp4';
import './Work.css';

const featuredProjects = [
  {
    img: stratskye,
    video: stratskyeVideo,
    title: "Stratskye",
    frameworks: "Next JS",
    category: "nextjs",
    description: "A B2B marketing site for SaaS and AI companies with animated storytelling, case studies and interactive ROI calculators.",
    link: "https://stratskye.com/"
  },
  {
    img: whatTheTruck,
    live: true,
    title: "What The Truck",
    frameworks: "React JS",
    category: "react",
    description: "A partner network connecting businesses with veteran service organizations through sponsorships and live events.",
    link: "https://www.whatthetruck.live/"
  },
  {
    img: zenylitics,
    live: true,
    title: "Zenylitics",
    frameworks: "WordPress",
    category: "wordpress",
    description: "A consulting site showing how contact centers can use conversation data to identify customer needs and improve service.",
    link: "https://zenylitics.com/"
  },
  {
    img: tasq,
    live: true,
    title: "Tasq",
    frameworks: "Vue JS",
    category: "vue",
    description: "An AI platform for oil and gas teams to search operational data, build models and automate workflows.",
    link: "https://tasq.io/"
  },
  {
    img: saltyTeeBox,
    live: true,
    title: "Salty Tee Box",
    frameworks: "WordPress, WooCommerce",
    category: "wordpress",
    description: "A golf apparel store with product collections, shopping cart and checkout for hats, polos and accessories.",
    link: "https://saltyteebox.com/"
  },
  {
    img: rotaryHospitality,
    video: rotaryVideo,
    title: "Rotary Hospitality",
    frameworks: "Shopify",
    category: "shopify",
    description: "An online store for hotel and resort teams to shop for bedding, bath products and dining supplies.",
    link: "https://rotaryhospitality.com/en-us"
  },
  {
    img: milhousingNetwork,
    video: milhousingVideo,
    title: "MilHousing Network",
    frameworks: "WordPress",
    category: "wordpress",
    description: "A relocation resource for military families with base search, local real estate guidance and PCS planning tools.",
    link: "https://milhousingnetwork.com/"
  },
  {
    img: m1PerformanceGroup,
    video: m1Video,
    title: "M1 Performance Group",
    frameworks: "WordPress",
    category: "wordpress",
    description: "A performance coaching site featuring Evan Marks' training programs, speaking engagements and coaching resources.",
    link: "https://m1performancegroup.com/"
  },
  {
    img: theAcctaxCompany,
    live: true,
    title: "The Acctax Company",
    frameworks: "WordPress",
    category: "wordpress",
    description: "A Toronto accounting firm's site with service guides, a sales tax calculator and a quick start form for new clients.",
    link: "https://theacctaxco.com/"
  },
];

function Preview({ project, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="work-dialog"
      aria-label={project.title}
      onCancel={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="work-bar">
        <strong>{project.title}</strong>
        <a href={project.link} target="_blank" rel="noopener noreferrer">
          Visit site <FiArrowUpRight />
        </a>
        <button aria-label="Close preview" onClick={onClose}><FiX /></button>
      </div>
      {project.live ? (
        <iframe
          title={project.title}
          src={project.link}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          referrerPolicy="no-referrer"
        />
      ) : (
        <video src={project.video} autoPlay playsInline muted controls loop />
      )}
    </dialog>
  );
}

function ProjectCard({ project, onPreview }) {
  const clip = useRef(null);
  const preview = project.live || project.video;
  const cover = (
    <>
      <img src={project.img} alt={project.title} />
      {project.video && (
        <video ref={clip} src={project.video}
          onPlaying={event => event.currentTarget.classList.add('playing')}
          onPause={event => event.currentTarget.classList.remove('playing')} muted playsInline loop preload="none" aria-hidden="true" />
      )}
      {preview && (
        <span className="work-action">
          {project.live ? <FiMaximize2 /> : <FiPlay />}
          {project.live ? 'Live preview' : 'Play demo'}
        </span>
      )}
    </>
  );

  return (
    <article className="work-card">
      {preview ? (
        <button
          className="work-cover"
          aria-label={`Preview ${project.title}`}
          onClick={() => onPreview(project)}
          onMouseEnter={() => {
            if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
              clip.current?.play().catch(() => {});
            }
          }}
          onMouseLeave={() => clip.current?.pause()}
        >
          {cover}
        </button>
      ) : project.link ? (
        <a className="work-cover" href={project.link} target="_blank" rel="noopener noreferrer">{cover}</a>
      ) : (
        <div className="work-cover">{cover}</div>
      )}
      <div className="work-copy">
        <span>{project.frameworks}</span>
        <h3>
          {project.link ? (
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              {project.title} <FiArrowUpRight />
            </a>
          ) : project.title}
        </h3>
        <p>{project.description}</p>
      </div>
    </article>
  );
}

const Work = () => {
  const [preview, setPreview] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerSlide, setItemsPerSlide] = useState(3);

  // Debounced resize handler
  const resizeTimeoutRef = useRef(null);

  useEffect(() => {
    const updateItemsPerSlide = () => {
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
      
      resizeTimeoutRef.current = setTimeout(() => {
        if (window.innerWidth < 768) {
          setItemsPerSlide(1);
        } else if (window.innerWidth < 1024) {
          setItemsPerSlide(2);
        } else {
          setItemsPerSlide(3);
        }
      }, 150);
    };

    updateItemsPerSlide();
    window.addEventListener('resize', updateItemsPerSlide);
    return () => {
      window.removeEventListener('resize', updateItemsPerSlide);
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, []);

  // Memoized and optimized projects data
  const existingProjects = useMemo(() => ({
    wordpress: [
      {
        img: proj23,
        title: "Japanos Dubai",
        frameworks: "WordPress",
        description: "Japanos Dubai is a modern Japanese fusion restaurant offering a unique blend of traditional flavors and contemporary dining in the heart of Dubai. Experience sushi, ramen, and street-style dishes with a creative twist.",
        link: "https://japanosdubai.com/"
      },
      {
        img: proj24,
        title: "Bike Box MT",
        frameworks: "WordPress",
        description: "Bike Box MT offers premium bike storage solutions, parts, and gear for cycling enthusiasts, ensuring protection and convenience for riders across Montana.",
        link: "https://bikeboxmt.com/"
      },
      {
        img: proj25,
        title: "Taskerz",
        frameworks: "WordPress",
        description: "Taskerz is a digital agency specializing in smart solutions for web development, branding, and growth marketing tailored for modern businesses.",
        link: "https://taskerz.com/"
      },
      {
        img: proj26,
        title: "Taskerz Fiberglass",
        frameworks: "WordPress",
        description: "Taskerz Fiberglass provides high-quality fiberglass fabrication services for industrial, commercial, and residential applications with durability and precision.",
        link: "https://fiberglass.taskerz.com/"
      },
      {
        img: proj27,
        title: "Make Customers for Life",
        frameworks: "WordPress",
        description: "Make Customers for Life is a business coaching platform focused on helping entrepreneurs build lasting relationships, grow sales, and scale sustainably.",
        link: "https://www.makecustomersforlife.com/"
      },
      {
        img: proj28,
        title: "Delawalla Biz",
        frameworks: "WordPress",
        description: "Delawalla Biz offers strategic consulting and business development services to help entrepreneurs launch, grow, and optimize their ventures successfully.",
        link: "https://www.delawallabiz.com/"
      },
      {
        img: proj29,
        title: "The Perfect Lawn",
        frameworks: "WordPress",
        description: "The Perfect Lawn provides professional lawn care, landscaping, and maintenance services, delivering lush, healthy lawns and beautiful outdoor spaces.",
        link: "https://theperfectlawn1.com/"
      },
      {
  img: proj30,
  title: "Best Biz Tech",
  frameworks: "WordPress",
  description: "Best Biz Tech is a tech-focused business consulting firm offering innovative solutions in IT, automation, and digital transformation for small to mid-sized enterprises.",
  link: "https://www.bestbiztech.com/"
}
,
      {
        img: proj16,
        title: "Personal Drivers",
        frameworks: "WordPress",
        description: "Professional driving service website with booking features and secure payment integration.",
        link: "https://www.personaldrivers.com/"
      },
      {
        img: proj17,
        title: "Lotus Psychiatry and Wellness",
        frameworks: "WordPress",
        description: "A clean and elegant psychiatry & wellness clinic site with appointment booking.",
        link: "https://lotuspsychiatryandwellness.com/"
      },
      {
        img: proj18,
        title: "Soho Tech Services",
        frameworks: "WordPress",
        description: "Technology services company website with sleek design and service showcases.",
        link: "https://sohotechservices.com/"
      },
      {
        img: proj19,
        title: "Soho Ad Labs",
        frameworks: "WordPress",
        description: "Advertising and marketing solutions website with portfolio showcase.",
        link: "https://sohoadlabs.com/"
      },
      {
        img: proj20,
        title: "Lotus Laboratories",
        frameworks: "WordPress",
        description: "Medical lab services platform with lab info & contact forms.",
        link: "https://lotus-laboratories.com/"
      },
      {
        img: proj21,
        title: "Marovis",
        frameworks: "WordPress",
        description: "Product-based site showcasing innovative IPTV streaming tools.",
        link: "https://marovis.com/"
      },
      {
        img: proj22,
        title: "Professional Drivers",
        frameworks: "WordPress",
        description: "Another domain for driver booking services with enhanced features.",
        link: "https://www.professionaldrivers.com/"
      }
    ],
    backend: [
      {
        img: proj8,
        title: "Toll & Gas Calculator",
        frameworks: "PHP Core",
        description: "A toll and gas calculator to estimate costs for road trips using TollGuru and Mapbox APIs.",
        link: "https://www.personaldrivers.com/road-trip/tools/gas-calculator/"
      },
      {
        img: proj9,
        title: "Entity Extractor",
        frameworks: "PHP Core",
        description: "A tool to extract and analyze entities from text using TextRazor and Google Search API."
      },
      {
        img: proj10,
        title: "Performance Reporting System",
        frameworks: "PHP Core, Node JS",
        description: "A performance reporting system that integrates PageSpeed API for comprehensive reporting."
      },
      {
        img: proj11,
        title: "Image Meta Content Generator",
        frameworks: "Python, Flask",
        description: "A tool for generating image metadata using the OpenAI API and other Python libraries."
      },
      {
        img: proj12,
        title: "NearBy Amtrak Stations Search",
        frameworks: "PHP",
        description: "A search tool for finding nearby Amtrak stations with easy access to station details."
      },
      {
        img: proj13,
        title: "Visitor Device Info",
        frameworks: "PHP Core",
        description: "A tool that collects and displays device information for visitors on the site."
      },
      {
        img: proj14,
        title: "Scraping Meta Content Tool",
        frameworks: "Node JS",
        description: "A content scraping tool that gathers meta-information from web pages for analysis."
      },
      {
        img: proj15,
        title: "CF7 SalesMessage SMS Integration",
        frameworks: "PHP Core",
        description: "An integration tool that sends SMS messages upon form submission using SalesMessage API."
      }
    ],
    react: [
      {
        img: proj1,
        title: "Virtual Reality Frontend APP",
        frameworks: "React JS",
        description: "A VR frontend application built with React JS for immersive virtual reality experiences.",
        link: "https://virtualreality-nine.vercel.app/"
      },
      {
        img: proj3,
        title: "MERN Medicare Booking App",
        frameworks: "React JS, Node JS, Express JS",
        description: "A complete Medicare booking application integrated with Stripe for secure payments.",
        link: "https://medicare-booking-frontend.vercel.app/"
      },
      {
        img: proj5,
        title: "Educational Website",
        frameworks: "React JS, Web3Forms",
        description: "An educational website built with React JS and Web3Forms for handling user submissions.",
        link: "https://edusity-nu.vercel.app/"
      },
      {
        img: proj6,
        title: "Netflix Clone",
        frameworks: "React JS, Firebase",
        description: "A Netflix clone using Firebase for authentication and TMDB API for movie data.",
        link: "https://netflix-clone-psi-three-66.vercel.app/"
      }
    ]
  }), []);

  const projects = useMemo(() => [
    ...featuredProjects,
    ...Object.entries(existingProjects).flatMap(([category, items]) =>
      items.map(project => ({ ...project, category }))
    )
  ], [existingProjects]);

  const categories = useMemo(() => [
    { id: 'all', label: 'All Projects' },
    { id: 'wordpress', label: 'WordPress' },
    { id: 'backend', label: 'Backend' },
    { id: 'react', label: 'React JS' },
    { id: 'nextjs', label: 'Next JS' },
    { id: 'vue', label: 'Vue JS' },
    { id: 'shopify', label: 'Shopify' }
  ].map(category => ({
    ...category,
    count: category.id === 'all' ? projects.length : projects.filter(project => project.category === category.id).length
  })), [projects]);

  const currentProjects = useMemo(() =>
    activeCategory === 'all'
      ? projects
      : projects.filter(project => project.category === activeCategory),
    [activeCategory, projects]
  );

  const totalSlides = Math.ceil(currentProjects.length / itemsPerSlide);

  useEffect(() => {
    setCurrentIndex(index => Math.min(index, Math.max(0, totalSlides - 1)));
  }, [totalSlides]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const handleCategoryChange = useCallback((category) => {
    setActiveCategory(category);
    setCurrentIndex(0);
  }, []);

  // Get visible projects for current slide
  const visibleProjects = useMemo(() => {
    const startIndex = currentIndex * itemsPerSlide;
    const endIndex = startIndex + itemsPerSlide;
    return currentProjects.slice(startIndex, endIndex);
  }, [currentProjects, currentIndex, itemsPerSlide]);

  return (
    <section id="work" aria-label="Portfolio">
      <div className="work-bar">
        <h2>Portfolio<span>.</span></h2>
        {totalSlides > 1 && (
          <div className="work-nav">
            <span aria-live="polite">{currentIndex + 1} / {totalSlides}</span>
            <button onClick={prevSlide} aria-label="Previous slide"><FiArrowLeft /></button>
            <button onClick={nextSlide} aria-label="Next slide"><FiArrowRight /></button>
          </div>
        )}
      </div>
      <div className="work-tabs">
        {categories.map(category => (
          <button
            key={category.id}
            aria-pressed={activeCategory === category.id}
            onClick={() => handleCategoryChange(category.id)}
          >
            {category.label} <small>{category.count}</small>
          </button>
        ))}
      </div>
      <div className="work-grid">
        {visibleProjects.map(project => (
          <ProjectCard key={project.title} project={project} onPreview={setPreview} />
        ))}
      </div>
      {totalSlides > 1 && (
        <div className="work-track">
          {Array.from({ length: totalSlides }, (_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              aria-current={index === currentIndex ? 'page' : undefined}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
      {preview && <Preview project={preview} onClose={() => setPreview(null)} />}
    </section>
  );
};

export default Work;

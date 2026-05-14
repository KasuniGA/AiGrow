// Centralised site data – nav structure, products, services, projects.

export const SERVICES = [
  {
    group: 'Greenhouse',
    items: [
      { title: 'Fully Enclosed GH', slug: 'fully-enclosed', type: 'Commercial', desc: 'Climate-sealed greenhouses with full environmental control for year-round commercial production.' },
      { title: 'Naturally Ventilated GH', slug: 'naturally-ventilated', type: 'Commercial', desc: 'Cost-efficient ventilated structures suited to tropical and temperate commercial farming.' },
      { title: 'Sawtooth GH', slug: 'sawtooth', type: 'Commercial', desc: 'High-airflow sawtooth roof design for premium ventilation in warm climates.' },
      { title: 'Rooftop GH', slug: 'rooftop', type: 'Individual', desc: 'Urban rooftop greenhouses turning unused roof space into productive growing area.' },
      { title: 'Garden Hobby GH', slug: 'garden-hobby', type: 'Individual', desc: 'Compact home greenhouses for hobbyists and home growers.' },
    ],
  },
  {
    group: 'Indoor Farming',
    items: [
      { title: 'Mushroom Farming', slug: 'mushroom', type: 'Indoor', desc: 'Climate-controlled mushroom cultivation rooms with full humidity and CO₂ control.' },
      { title: 'Container Farming', slug: 'container', type: 'Indoor', desc: 'Modular container-based vertical farms — deploy anywhere, grow anything.' },
    ],
  },
  {
    group: 'Home & Landscape',
    items: [
      { title: 'Home Gardening & Landscaping', slug: 'home-gardening', type: 'Residential', desc: 'Design and installation for productive home gardens and edible landscapes.' },
      { title: 'Fresh Products', slug: 'fresh-products', type: 'Produce', desc: 'Farm-fresh produce grown in our greenhouses, delivered direct.' },
    ],
  },
]

export const PRODUCTS = [
  {
    group: 'Environmental Monitoring & Control / GH Automations',
    items: [
      { title: 'Smart Climate Control', slug: 'climate-control', desc: 'Real-time temperature, humidity, CO₂ and lux monitoring with automatic actuator control.', icon: 'climate' },
      { title: 'Fertigation System', slug: 'fertigation', desc: 'Automated dosing of fertiliser and water for precise nutrient delivery.', icon: 'drop' },
      { title: 'Grow Light', slug: 'grow-light', desc: 'Spectrum-tuned LED lighting that boosts yield in low-light conditions.', icon: 'sun' },
      { title: 'Humidifier', slug: 'humidifier', desc: 'High-efficiency humidifiers for stable indoor growing environments.', icon: 'mist' },
      { title: 'Soil Moisture Sensor Unit', slug: 'soil-moisture-sensor', desc: 'Wireless sensors that measure root-zone moisture and trigger irrigation.', icon: 'sensor' },
    ],
  },
  {
    group: 'Resource Monitoring Systems',
    items: [
      { title: 'EC/pH Meter', slug: 'ec-ph-meter', desc: 'Inline EC and pH monitoring to keep nutrient solutions in the right range.', icon: 'beaker' },
      { title: 'Energy Meter', slug: 'energy-meter', desc: 'Track energy consumption across pumps, fans and lights.', icon: 'bolt' },
      { title: 'Water Meter', slug: 'water-meter', desc: 'Precise water-usage tracking across irrigation lines.', icon: 'water' },
    ],
  },
  {
    group: 'Irrigation Optimisation',
    items: [
      { title: 'Plant Feeder', slug: 'plant-feeder', desc: 'Targeted plant-level fertigation for hydroponic and substrate systems.', icon: 'feeder' },
      { title: 'Smart Dripper', slug: 'smart-dripper', desc: 'Smart drip emitters that adapt flow to plant demand and soil feedback.', icon: 'dripper' },
    ],
  },
]

export const ADVANTAGES = [
  { title: 'Remote Monitoring', desc: 'Manage your greenhouse from anywhere, on any device.', icon: '📡' },
  { title: 'Low Operation Costs', desc: 'Automation cuts labour and resource use dramatically.', icon: '💰' },
  { title: 'High Yield', desc: 'Optimised conditions push productivity to its peak.', icon: '🌾' },
  { title: 'Pesticide-Free', desc: 'Controlled environments mean clean, healthy produce.', icon: '🌿' },
  { title: 'Water & Energy Smart', desc: 'Conserve resources without compromising growth.', icon: '💧' },
  { title: 'Real-Time Feedback', desc: 'Live sensor data and AI-driven insights, 24/7.', icon: '⚡' },
]

export const PROJECTS = [
  { title: 'Highland Tomato Farm', location: 'Nuwara Eliya', tag: 'Fully Enclosed GH', size: '2,400 m²' },
  { title: 'Urban Leaf Rooftop', location: 'Colombo', tag: 'Rooftop GH', size: '480 m²' },
  { title: 'Sawtooth Capsicum Estate', location: 'Hambantota', tag: 'Sawtooth GH', size: '5,000 m²' },
  { title: 'Container Microgreens', location: 'Kandy', tag: 'Container Farming', size: '40 ft container' },
  { title: 'Mushroom Production Hall', location: 'Galle', tag: 'Mushroom Farm', size: '600 m²' },
  { title: 'Hobby Garden Showcase', location: 'Battaramulla', tag: 'Garden Hobby GH', size: '40 m²' },
]

export const CONTACT = {
  address: 'Bay 1-5, TRACE Expert City, Colombo 10, Sri Lanka',
  phone: '+94 770 555 554',
  phoneTel: '+94770555554',
  email: 'info@aigrow.lk',
  social: {
    facebook: 'https://facebook.com/AiGROW',
    instagram: 'https://instagram.com/aigrow.srilanka/',
    whatsapp: 'https://wa.me/94770555554',
  },
}

export const NAV = [
  { label: 'Home', to: '/' },
  {
    label: 'Services',
    to: '/services',
    columns: SERVICES.map((g) => ({
      title: g.group,
      links: g.items.map((i) => ({ label: i.title, to: `/services/${i.slug}` })),
    })),
  },
  {
    label: 'Products',
    to: '/products',
    columns: PRODUCTS.map((g) => ({
      title: g.group,
      links: g.items.map((i) => ({ label: i.title, to: `/products/${i.slug}` })),
    })),
  },
  {
    label: 'About Us',
    to: '/about',
    columns: [
      {
        title: 'Company',
        links: [
          { label: 'Our Story', to: '/about/our-story' },
          { label: 'News', to: '/about/news' },
          { label: 'Blog', to: '/about/blog' },
        ],
      },
    ],
  },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
]

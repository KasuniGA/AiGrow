import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import About, { OurStory, News, Blog } from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import './App.css'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />

        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServiceDetail />} />

        <Route path="products" element={<Products />} />
        <Route path="products/:slug" element={<ProductDetail />} />

        <Route path="about" element={<About />}>
          <Route index element={<Navigate to="our-story" replace />} />
          <Route path="our-story" element={<OurStory />} />
          <Route path="news" element={<News />} />
          <Route path="blog" element={<Blog />} />
        </Route>

        <Route path="projects" element={<Projects />} />
        <Route path="contact" element={<Contact />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

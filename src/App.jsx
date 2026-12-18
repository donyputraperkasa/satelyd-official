import { useState } from 'react'
import { Footer } from './components/Footer'
import { Modal } from './components/Modal'
import { ShootingStars } from './components/ShootingStars'
import { CardsLayout } from './components/CardsLayout'
import { RatingTagline } from './components/RatingTagline'
import './App.css'
import {
  ToastNotice,
  FloatingContact,
  GlobalLoading,
} from './components/brand-kit'

function App() {
  const [activeModalKey, setActiveModalKey] = useState(null)

  const handleOpenModal = (key) => {
    setActiveModalKey(key)
  }

  const handleCloseModal = () => {
    setActiveModalKey(null)
  }

  return (
    <div className="page-container">
      <GlobalLoading />
      <ToastNotice />
      <ShootingStars />

      <main className="main-content">
        <h1 className="page-title">welcome to satelyd.id</h1>
        <p className="page-subtitle">
          Selamat datang di satelyd.id — platform ini menyediakan pendampingan les privat matematika secara home visit maupun di caffee, serta layanan pembuatan website sederhana yang sampel nya dapat anda lihat di menu.
        </p>
        <CardsLayout onOpenModal={handleOpenModal} />
        
        {/* Rating Pill (Dibesarkan Sedikit) & Button Tanya Dulu di Sebelahnya */}
        <RatingTagline />
      </main>

      <div className="bottom-section">
        <Footer />
      </div>

      <Modal
        activeKey={activeModalKey}
        onClose={handleCloseModal}
      />
      <FloatingContact />
    </div>
  )
}

export default App

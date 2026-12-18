import { Check, Copy, MessageCircle, X } from 'lucide-react'
import { useState } from 'react'
import catImg from './cat.png'
import btcQrImg from './btc-qr.jpg'

const BTC_WALLET_ADDRESS = 'bc1quh3pskdtmfxtfg7lxle2s7agfn4yk3zwl6ysf4'
// alamat wallet bitcoin di aplikasi PINTU

export function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BTC_WALLET_ADDRESS)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  }

  return (
    <>
      {isOpen ? (
        <button
          type="button"
          className="floating-backdrop"
          onClick={() => setIsOpen(false)}
          aria-label="Tutup panel donasi"
        />
      ) : null}

      <div className="floating-contact-container">
        {isOpen ? (
          <section className="floating-help-card floating-donate-card">
            <div className="floating-donate-header">
              <div className="floating-donate-title-wrap">
                <p className="floating-help-title">Donate Bitcoin to Develop</p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="floating-close-btn"
                aria-label="Tutup panel donasi"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>

            <div className="floating-donate-qr-wrap">
              <img
                src={btcQrImg}
                alt="QR Code Wallet Bitcoin"
                className="floating-donate-qr"
              />
            </div>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="floating-wallet-btn"
              title="Salin alamat wallet Bitcoin"
            >
              <span className="floating-wallet-address">{BTC_WALLET_ADDRESS}</span>
              <span className="floating-wallet-copy-icon" aria-hidden="true">
                {copied ? <Check size={15} /> : <Copy size={15} />}
              </span>
            </button>
            {copied ? <p className="floating-wallet-copied">Alamat wallet tersalin</p> : null}
          </section>
        ) : null}

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="floating-cat-btn"
          aria-label={isOpen ? 'Tutup panel donasi' : 'Donate to Develop'}
          title="Donate to develop"
        >
          <img
            src={catImg}
            alt="Donate to develop"
            width={54}
            height={54}
            className="floating-cat-img"
          />
          <span className="floating-cat-badge">
            <MessageCircle size={16} color="#ffffff" strokeWidth={2} aria-hidden="true" />
          </span>
        </button>
      </div>
    </>
  )
}

export default FloatingContact

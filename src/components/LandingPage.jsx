import { useNavigate } from 'react-router-dom'

function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 flex flex-col text-white">

      {/* Header - hanya label kanan atas */}
      <header className="w-full px-8 py-5 flex justify-end">
        <span className="text-blue-200 text-sm">SIG ITERA 2025/2026</span>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 gap-6">

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-2 text-sm text-blue-100 tracking-widest uppercase">
          Sistem Informasi Geografis
        </div>

        <h1 className="text-5xl font-extrabold leading-tight max-w-2xl">
          Sistem Informasi <br />
          <span className="text-yellow-300">Parkir Publik</span>
        </h1>

        <h2 className="text-2xl font-medium text-blue-200">
          Kota Yogyakarta
        </h2>

        <p className="text-blue-100 max-w-lg text-base leading-relaxed">
          Temukan lokasi parkir terdekat, cek kapasitas kendaraan, dan jelajahi
          zona pelayanan parkir di seluruh wilayah Kota Yogyakarta secara interaktif.
        </p>

        {/* Tombol diperbesar */}
        <button
          onClick={() => navigate('/map')}
          className="mt-2 bg-yellow-400 text-blue-900 font-extrabold px-16 py-5 rounded-full text-2xl hover:bg-yellow-300 transition-all shadow-xl hover:shadow-yellow-400/30 hover:scale-105"
        >
          Buka Peta Interaktif →
        </button>

        {/* Stats di bawah tombol, tetap tengah */}
        <div className="flex gap-12 mt-4 text-center">
          <div className="flex flex-col gap-1">
            <span className="text-4xl font-extrabold">95</span>
            <span className="text-blue-200 text-sm">Lokasi Parkir</span>
          </div>
          <div className="w-px bg-white/20" />
          <div className="flex flex-col gap-1">
            <span className="text-4xl font-extrabold">21</span>
            <span className="text-blue-200 text-sm">Zona Pelayanan</span>
          </div>
          <div className="w-px bg-white/20" />
          <div className="flex flex-col gap-1">
            <span className="text-4xl font-extrabold">4</span>
            <span className="text-blue-200 text-sm">Jenis Kendaraan</span>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="w-full text-center py-4 text-blue-300 text-xs border-t border-white/10">
        Institut Teknologi Sumatera · Hayyatul Fajri & Ferdinand
      </footer>

    </div>
  )
}

export default LandingPage
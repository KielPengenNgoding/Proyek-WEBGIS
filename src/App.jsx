import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useCallback } from 'react'
import Map from './components/Map'
import Sidebar from './components/Sidebar'
import LandingPage from './components/LandingPage'
import ParkingForm from './components/ParkingForm'
import DeleteConfirm from './components/DeleteConfirm'
import Toast from './components/Toast'
import { createParking, updateParking, deleteParking, getParkingDetail } from './services/api'

function MapView() {
  const [filters, setFilters] = useState({})

  // ── CRUD state ────────────────────────────────────────────────
  const [formMode, setFormMode]   = useState(null)   // 'create' | 'edit' | null
  const [editData, setEditData]   = useState(null)   // LokasiParkirResponse
  const [deleteTarget, setDeleteTarget] = useState(null) // properties dari popup
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast]         = useState(null)   // { message, type }
  const [refreshKey, setRefreshKey] = useState(0)    // trigger re-fetch peta

  const showToast = (message, type = 'success') => setToast({ message, type })
  const hideToast = () => setToast(null)

  // ── Buka form tambah ─────────────────────────────────────────
  const handleTambah = () => {
    setEditData(null)
    setFormMode('create')
  }

  // ── Buka form edit (dari popup) ───────────────────────────────
  const handleEdit = useCallback(async (properties) => {
    try {
      // Ambil detail lengkap agar field seperti jam_buka dll tersedia
      const detail = await getParkingDetail(properties.id_lokasi)
      setEditData(detail)
      setFormMode('edit')
    } catch {
      showToast('Gagal mengambil detail lokasi.', 'error')
    }
  }, [])

  // ── Buka konfirmasi hapus (dari popup) ───────────────────────
  const handleDeleteRequest = useCallback((properties) => {
    setDeleteTarget(properties)
  }, [])

  // ── Submit form (create atau edit) ───────────────────────────
  const handleFormSubmit = async (payload) => {
    setIsLoading(true)
    try {
      if (formMode === 'create') {
        const created = await createParking(payload)
        showToast(`✅ Lokasi "${created.nama_lokasi}" berhasil ditambahkan.`)
      } else {
        const updated = await updateParking(editData.id_lokasi, payload)
        showToast(`✅ "${updated.nama_lokasi}" berhasil diperbarui.`)
      }
      setFormMode(null)
      setEditData(null)
      setRefreshKey(k => k + 1) // refresh peta
    } catch (err) {
      const detail = err?.response?.data?.detail
      showToast(
        typeof detail === 'string' ? detail : 'Gagal menyimpan lokasi.',
        'error'
      )
    } finally {
      setIsLoading(false)
    }
  }

  // ── Konfirmasi hapus ─────────────────────────────────────────
  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return
    setIsLoading(true)
    try {
      await deleteParking(deleteTarget.id_lokasi)
      showToast(`🗑️ "${deleteTarget.nama_lokasi}" berhasil dihapus.`)
      setDeleteTarget(null)
      setRefreshKey(k => k + 1)
    } catch (err) {
      const detail = err?.response?.data?.detail
      showToast(
        typeof detail === 'string' ? detail : 'Gagal menghapus lokasi.',
        'error'
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw' }}>
      {/* Sidebar dengan tombol Tambah */}
      <Sidebar
        filters={filters}
        setFilters={setFilters}
        onTambah={handleTambah}
      />

      {/* Peta — refreshKey memaksa re-fetch saat data berubah */}
      <div style={{ flex: 1, position: 'relative' }}>
        <Map
          filters={filters}
          refreshKey={refreshKey}
          onEdit={handleEdit}
          onDelete={handleDeleteRequest}
        />
      </div>

      {/* Modal: Form Tambah / Edit */}
      {formMode && (
        <ParkingForm
          initialData={formMode === 'edit' ? editData : null}
          onSubmit={handleFormSubmit}
          onCancel={() => { setFormMode(null); setEditData(null) }}
          isLoading={isLoading}
        />
      )}

      {/* Modal: Konfirmasi Hapus */}
      {deleteTarget && (
        <DeleteConfirm
          parking={deleteTarget}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
          isLoading={isLoading}
        />
      )}

      {/* Toast Notifikasi */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={hideToast} />
      )}
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/map" element={<MapView />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
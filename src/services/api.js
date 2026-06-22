import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
})

// ── READ ─────────────────────────────────────────────────────────────────────

// Ambil semua parkir (dengan filter opsional)
export const getParkingAll = (filters = {}) =>
  api.get('/parking/', { params: filters }).then(r => r.data)

// Parkir dalam radius
export const getParkingRadius = (longitude, latitude, radius_m, jenis_kendaraan = null) =>
  api.get('/parking/radius', {
    params: { longitude, latitude, radius_m, ...(jenis_kendaraan && { jenis_kendaraan }) }
  }).then(r => r.data)

// N parkir terdekat (KNN)
export const getParkingNearest = (longitude, latitude, n = 5, jenis_kendaraan = null) =>
  api.get('/parking/nearest', {
    params: { longitude, latitude, n, ...(jenis_kendaraan && { jenis_kendaraan }) }
  }).then(r => r.data)

// Detail satu parkir
export const getParkingDetail = (id) =>
  api.get(`/parking/${id}`).then(r => r.data)

// Semua zona Voronoi
export const getZones = () =>
  api.get('/zones/geojson').then(r => r.data)

// Semua kategori kendaraan
export const getCategories = () =>
  api.get('/categories/').then(r => r.data)

// ── CREATE ───────────────────────────────────────────────────────────────────

/**
 * Buat lokasi parkir baru.
 * @param {Object} payload - sesuai LokasiParkirCreate schema
 * @returns {Promise<LokasiParkirResponse>}
 */
export const createParking = (payload) =>
  api.post('/parking/', payload).then(r => r.data)

// ── UPDATE ───────────────────────────────────────────────────────────────────

/**
 * Update lokasi parkir.
 * @param {number} id
 * @param {Object} payload - sesuai LokasiParkirUpdate schema (field opsional)
 * @returns {Promise<LokasiParkirResponse>}
 */
export const updateParking = (id, payload) =>
  api.put(`/parking/${id}`, payload).then(r => r.data)

// ── DELETE ───────────────────────────────────────────────────────────────────

/**
 * Hapus lokasi parkir (204 No Content).
 * @param {number} id
 * @returns {Promise<void>}
 */
export const deleteParking = (id) =>
  api.delete(`/parking/${id}`)

// ── JENIS KENDARAAN ──────────────────────────────────────────────────────────

/**
 * Ambil daftar jenis kendaraan untuk satu lokasi.
 */
export const getParkingJenis = (id_lokasi) =>
  api.get(`/parking/${id_lokasi}/jenis`).then(r => r.data)

/**
 * Tambah jenis kendaraan ke lokasi.
 * @param {number} id_lokasi
 * @param {Object} payload - { id_jenis, kapasitas?, tarif_khusus?, catatan? }
 */
export const addParkingJenis = (id_lokasi, payload) =>
  api.post(`/parking/${id_lokasi}/jenis`, payload).then(r => r.data)

/**
 * Hapus jenis kendaraan dari lokasi.
 * @param {number} id_lokasi
 * @param {number} id_jenis
 */
export const removeParkingJenis = (id_lokasi, id_jenis) =>
  api.delete(`/parking/${id_lokasi}/jenis/${id_jenis}`)
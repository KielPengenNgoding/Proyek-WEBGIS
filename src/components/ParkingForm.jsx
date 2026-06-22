import { useState, useEffect } from 'react'

const EMPTY_FORM = {
  nama_lokasi: '',
  alamat: '',
  kapasitas_total: '',
  tarif_per_jam: '0',
  operator: '',
  operator_tipe: '',
  jam_buka: '',
  jam_tutup: '',
  fee_berbayar: false,
  beratap: false,
  penerangan: false,
  akses_disabilitas: false,
  permukaan: '',
  tipe_parkir: '',
  status: 'aktif',
  osm_id: '',
  longitude: '',
  latitude: '',
}

const PERMUKAAN_OPTIONS = ['Aspal', 'Beton', 'Paving', 'Tanah', 'Kerikil']
const TIPE_OPTIONS      = ['On-street', 'Off-street', 'Basement', 'Gedung']
const STATUS_OPTIONS    = ['aktif', 'nonaktif', 'renovasi']

/* ─── helpers ─────────────────────────────────────────────── */

function SectionLabel({ children }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:12, margin:'8px 0 4px' }}>
      <span style={{ fontSize:12, fontWeight:700, color:'#2563eb', letterSpacing:2, textTransform:'uppercase', whiteSpace:'nowrap' }}>
        {children}
      </span>
      <div style={{ flex:1, height:1, background:'#bfdbfe' }} />
    </div>
  )
}

function Field({ label, required, error, half, children }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:6, flex: half ? '1 1 calc(50% - 8px)' : '1 1 100%' }}>
      <label style={{ fontSize:13, fontWeight:600, color:'#374151' }}>
        {label}
        {required && <span style={{ color:'#f87171', marginLeft:2 }}>*</span>}
      </label>
      {children}
      {error && <p style={{ fontSize:12, color:'#ef4444', margin:0 }}>{error}</p>}
    </div>
  )
}

function Row({ children }) {
  return (
    <div style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
      {children}
    </div>
  )
}

const inputStyle = (error) => ({
  width: '100%',
  boxSizing: 'border-box',
  border: `1.5px solid ${error ? '#f87171' : '#d1d5db'}`,
  borderRadius: 10,
  padding: '11px 14px',
  fontSize: 14,
  color: '#111827',
  background: error ? '#fef2f2' : '#fff',
  outline: 'none',
  transition: 'border-color .15s',
})

const selectStyle = {
  width: '100%',
  boxSizing: 'border-box',
  border: '1.5px solid #d1d5db',
  borderRadius: 10,
  padding: '11px 14px',
  fontSize: 14,
  color: '#111827',
  background: '#fff',
  outline: 'none',
  appearance: 'auto',
}

function Toggle({ value, onChange, icon, label }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      style={{
        flex: '1 1 calc(50% - 8px)',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '13px 16px',
        borderRadius: 10,
        border: value ? '2px solid #2563eb' : '2px solid #e5e7eb',
        background: value ? '#2563eb' : '#fff',
        color: value ? '#fff' : '#6b7280',
        fontWeight: 600,
        fontSize: 14,
        cursor: 'pointer',
        transition: 'all .15s',
      }}
    >
      <span style={{ fontSize:18 }}>{icon}</span>
      {label}
      <span style={{
        marginLeft:'auto',
        width:20, height:20,
        borderRadius:'50%',
        background: value ? 'rgba(255,255,255,0.35)' : '#e5e7eb',
        display:'flex', alignItems:'center', justifyContent:'center',
        fontSize:11, fontWeight:700,
      }}>
        {value ? '✓' : ''}
      </span>
    </button>
  )
}

/* ─── main ─────────────────────────────────────────────────── */

export default function ParkingForm({ initialData, onSubmit, onCancel, isLoading }) {
  const [form, setForm]     = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const isEdit              = !!initialData?.id_lokasi

  useEffect(() => {
    if (initialData) {
      setForm({
        nama_lokasi:       initialData.nama_lokasi       ?? '',
        alamat:            initialData.alamat             ?? '',
        kapasitas_total:   initialData.kapasitas_total    ?? '',
        tarif_per_jam:     initialData.tarif_per_jam      ?? '0',
        operator:          initialData.operator           ?? '',
        operator_tipe:     initialData.operator_tipe      ?? '',
        jam_buka:          initialData.jam_buka           ?? '',
        jam_tutup:         initialData.jam_tutup          ?? '',
        fee_berbayar:      initialData.fee_berbayar       ?? false,
        beratap:           initialData.beratap            ?? false,
        penerangan:        initialData.penerangan         ?? false,
        akses_disabilitas: initialData.akses_disabilitas  ?? false,
        permukaan:         initialData.permukaan          ?? '',
        tipe_parkir:       initialData.tipe_parkir        ?? '',
        status:            initialData.status             ?? 'aktif',
        osm_id:            initialData.osm_id             ?? '',
        longitude:         initialData.longitude          ?? '',
        latitude:          initialData.latitude           ?? '',
      })
    } else {
      setForm(EMPTY_FORM)
    }
    setErrors({})
  }, [initialData])

  const set    = (key) => (e)  => setForm(f => ({ ...f, [key]: e.target.value }))
  const setVal = (key) => (val) => setForm(f => ({ ...f, [key]: val }))

  const validate = () => {
    const errs = {}
    if (!form.nama_lokasi.trim()) errs.nama_lokasi = 'Wajib diisi'
    const lon = parseFloat(form.longitude)
    const lat = parseFloat(form.latitude)
    if (!form.longitude || isNaN(lon) || lon < 110.0 || lon > 111.0)
      errs.longitude = 'Range: 110.0 – 111.0'
    if (!form.latitude || isNaN(lat) || lat < -8.1 || lat > -7.5)
      errs.latitude = 'Range: -8.1 – -7.5'
    if (form.kapasitas_total !== '' && (isNaN(form.kapasitas_total) || Number(form.kapasitas_total) < 0))
      errs.kapasitas_total = 'Harus ≥ 0'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return
    onSubmit({
      ...form,
      kapasitas_total: form.kapasitas_total !== '' ? Number(form.kapasitas_total) : null,
      tarif_per_jam:   form.tarif_per_jam   !== '' ? Number(form.tarif_per_jam)   : 0,
      longitude:       parseFloat(form.longitude),
      latitude:        parseFloat(form.latitude),
      jam_buka:        form.jam_buka      || null,
      jam_tutup:       form.jam_tutup     || null,
      osm_id:          form.osm_id        || null,
      operator:        form.operator      || null,
      operator_tipe:   form.operator_tipe || null,
      alamat:          form.alamat        || null,
      permukaan:       form.permukaan     || null,
      tipe_parkir:     form.tipe_parkir   || null,
    })
  }

  /* overlay */
  return (
    <div style={{
      position:'fixed', inset:0, zIndex:2000,
      display:'flex', alignItems:'center', justifyContent:'center',
      background:'rgba(0,0,0,0.55)', backdropFilter:'blur(4px)',
      padding:24,
    }}>
      {/* card */}
      <div style={{
        background:'#fff',
        borderRadius:20,
        boxShadow:'0 25px 60px rgba(0,0,0,0.25)',
        width:'100%',
        maxWidth:680,
        maxHeight:'92vh',
        display:'flex',
        flexDirection:'column',
        overflow:'hidden',
      }}>

        {/* ── HEADER ── */}
        <div style={{
          background: isEdit
            ? 'linear-gradient(135deg,#4f46e5,#2563eb)'
            : 'linear-gradient(135deg,#1d4ed8,#3b82f6)',
          padding:'22px 28px',
          display:'flex', alignItems:'center', justifyContent:'space-between',
          flexShrink:0,
        }}>
          <div>
            <h2 style={{ margin:0, fontSize:20, fontWeight:700, color:'#fff' }}>
              {isEdit ? '✏️ Edit Lokasi Parkir' : '➕ Tambah Lokasi Parkir'}
            </h2>
            <p style={{ margin:'4px 0 0', fontSize:13, color:'rgba(255,255,255,0.7)' }}>
              {isEdit
                ? `${initialData.kode_lokasi} · ${initialData.nama_lokasi}`
                : 'Isi semua field yang diperlukan'}
            </p>
          </div>
          <button onClick={onCancel} style={{
            width:36, height:36, borderRadius:'50%',
            background:'rgba(255,255,255,0.2)', border:'none',
            color:'#fff', fontSize:18, cursor:'pointer',
            display:'flex', alignItems:'center', justifyContent:'center',
            transition:'background .15s',
          }}>✕</button>
        </div>

        {/* ── BODY ── */}
        <div style={{
          overflowY:'auto', flex:1,
          padding:'24px 28px',
          display:'flex', flexDirection:'column', gap:16,
        }}>

          {/* IDENTITAS */}
          <SectionLabel>🏷️ Identitas</SectionLabel>

          <Field label="Nama Lokasi" required error={errors.nama_lokasi}>
            <input
              value={form.nama_lokasi} onChange={set('nama_lokasi')}
              placeholder="Contoh: Parkir Malioboro Selatan"
              style={inputStyle(errors.nama_lokasi)}
            />
          </Field>

          <Field label="Alamat">
            <textarea
              value={form.alamat} onChange={set('alamat')}
              placeholder="Jl. Malioboro No. 1, Yogyakarta"
              rows={2}
              style={{ ...inputStyle(false), resize:'none', fontFamily:'inherit' }}
            />
          </Field>

          <Row>
            <Field label="Operator" half>
              <input value={form.operator} onChange={set('operator')}
                placeholder="Nama pengelola"
                style={inputStyle(false)} />
            </Field>
            <Field label="Tipe Operator" half>
              <input value={form.operator_tipe} onChange={set('operator_tipe')}
                placeholder="Swasta / Pemerintah"
                style={inputStyle(false)} />
            </Field>
          </Row>

          {/* KOORDINAT */}
          <SectionLabel>📍 Koordinat</SectionLabel>

          <Row>
            <Field label="Longitude" required error={errors.longitude} half>
              <input type="number" step="0.000001" value={form.longitude} onChange={set('longitude')}
                placeholder="110.3644"
                style={inputStyle(errors.longitude)} />
            </Field>
            <Field label="Latitude" required error={errors.latitude} half>
              <input type="number" step="0.000001" value={form.latitude} onChange={set('latitude')}
                placeholder="-7.7956"
                style={inputStyle(errors.latitude)} />
            </Field>
          </Row>

          <div style={{
            background:'#eff6ff', border:'1px solid #bfdbfe',
            borderRadius:10, padding:'10px 14px',
            fontSize:13, color:'#3b82f6',
          }}>
            💡 Longitude: <strong>110.0 – 111.0</strong> &nbsp;|&nbsp; Latitude: <strong>-8.1 – -7.5</strong>
            &nbsp;(wilayah Kota Yogyakarta)
          </div>

          {/* DETAIL */}
          <SectionLabel>📋 Detail</SectionLabel>

          <Row>
            <Field label="Kapasitas (slot)" error={errors.kapasitas_total} half>
              <input type="number" min="0" value={form.kapasitas_total} onChange={set('kapasitas_total')}
                placeholder="50"
                style={inputStyle(errors.kapasitas_total)} />
            </Field>
            <Field label="Tarif / jam (Rp)" half>
              <input type="number" min="0" step="500" value={form.tarif_per_jam} onChange={set('tarif_per_jam')}
                placeholder="2000"
                style={inputStyle(false)} />
            </Field>
          </Row>

          <Row>
            <Field label="Jam Buka" half>
              <input type="time" value={form.jam_buka} onChange={set('jam_buka')}
                style={inputStyle(false)} />
            </Field>
            <Field label="Jam Tutup" half>
              <input type="time" value={form.jam_tutup} onChange={set('jam_tutup')}
                style={inputStyle(false)} />
            </Field>
          </Row>

          <Row>
            <Field label="Permukaan" half>
              <select value={form.permukaan} onChange={set('permukaan')} style={selectStyle}>
                <option value="">— Pilih —</option>
                {PERMUKAAN_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </Field>
            <Field label="Tipe Parkir" half>
              <select value={form.tipe_parkir} onChange={set('tipe_parkir')} style={selectStyle}>
                <option value="">— Pilih —</option>
                {TIPE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </Field>
          </Row>

          <Row>
            <Field label="Status" half>
              <select value={form.status} onChange={set('status')} style={selectStyle}>
                {STATUS_OPTIONS.map(o => (
                  <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>
                ))}
              </select>
            </Field>
            <Field label="OSM ID" half>
              <input value={form.osm_id} onChange={set('osm_id')}
                placeholder="way/123456789"
                style={inputStyle(false)} />
            </Field>
          </Row>

          {/* FASILITAS */}
          <SectionLabel>🏗️ Fasilitas</SectionLabel>

          <div style={{ display:'flex', flexWrap:'wrap', gap:12 }}>
            <Toggle value={form.fee_berbayar}     onChange={setVal('fee_berbayar')}     icon="💰" label="Berbayar" />
            <Toggle value={form.beratap}           onChange={setVal('beratap')}           icon="🏠" label="Beratap" />
            <Toggle value={form.penerangan}        onChange={setVal('penerangan')}        icon="💡" label="Penerangan" />
            <Toggle value={form.akses_disabilitas} onChange={setVal('akses_disabilitas')} icon="♿" label="Akses Disabilitas" />
          </div>

        </div>

        {/* ── FOOTER ── */}
        <div style={{
          padding:'16px 28px',
          borderTop:'1px solid #f3f4f6',
          background:'#f9fafb',
          display:'flex', alignItems:'center', justifyContent:'space-between',
          flexShrink:0,
        }}>
          <p style={{ margin:0, fontSize:12, color:'#9ca3af' }}>
            <span style={{ color:'#f87171' }}>*</span> Field wajib diisi
          </p>
          <div style={{ display:'flex', gap:12 }}>
            <button onClick={onCancel} disabled={isLoading} style={{
              padding:'11px 22px', borderRadius:10,
              border:'1.5px solid #d1d5db', background:'#fff',
              color:'#374151', fontSize:14, fontWeight:600,
              cursor:'pointer', transition:'background .15s',
              opacity: isLoading ? 0.5 : 1,
            }}>
              Batal
            </button>
            <button onClick={handleSubmit} disabled={isLoading} style={{
              padding:'11px 26px', borderRadius:10,
              border:'none',
              background: isLoading ? '#93c5fd' : '#2563eb',
              color:'#fff', fontSize:14, fontWeight:700,
              cursor: isLoading ? 'not-allowed' : 'pointer',
              display:'flex', alignItems:'center', gap:8,
              transition:'background .15s',
              boxShadow:'0 4px 12px rgba(37,99,235,0.3)',
            }}>
              {isLoading ? (
                <svg style={{ animation:'spin 1s linear infinite', width:16, height:16 }} viewBox="0 0 24 24" fill="none">
                  <style>{'@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}'}</style>
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="4" opacity="0.25"/>
                  <path fill="white" opacity="0.75" d="M4 12a8 8 0 018-8v8H4z"/>
                </svg>
              ) : (
                <span>{isEdit ? '💾' : '➕'}</span>
              )}
              {isEdit ? 'Simpan Perubahan' : 'Tambah Lokasi'}
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
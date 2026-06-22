export default function DeleteConfirm({ parking, onConfirm, onCancel, isLoading }) {
  if (!parking) return null

  return (
    <div style={{
      position:'fixed', inset:0, zIndex:2000,
      display:'flex', alignItems:'center', justifyContent:'center',
      background:'rgba(0,0,0,0.55)', backdropFilter:'blur(4px)',
      padding:24,
    }}>
      <div style={{
        background:'#fff',
        borderRadius:20,
        boxShadow:'0 25px 60px rgba(0,0,0,0.25)',
        width:'100%',
        maxWidth:480,
        display:'flex',
        flexDirection:'column',
        overflow:'hidden',
      }}>

        {/* HEADER */}
        <div style={{
          background:'linear-gradient(135deg,#ef4444,#f43f5e)',
          padding:'22px 28px',
          display:'flex', alignItems:'center', justifyContent:'space-between',
        }}>
          <h2 style={{ margin:0, fontSize:20, fontWeight:700, color:'#fff' }}>
            🗑️ Hapus Lokasi Parkir
          </h2>
          <button onClick={onCancel} style={{
            width:36, height:36, borderRadius:'50%',
            background:'rgba(255,255,255,0.2)', border:'none',
            color:'#fff', fontSize:18, cursor:'pointer',
            display:'flex', alignItems:'center', justifyContent:'center',
          }}>✕</button>
        </div>

        {/* BODY */}
        <div style={{ padding:'36px 32px', textAlign:'center' }}>
          <div style={{
            width:72, height:72, borderRadius:'50%',
            background:'#fef2f2',
            display:'flex', alignItems:'center', justifyContent:'center',
            margin:'0 auto 20px', fontSize:32,
          }}>🗑️</div>

          <p style={{ margin:'0 0 8px', fontSize:15, color:'#6b7280' }}>
            Yakin ingin menghapus lokasi parkir ini?
          </p>

          <p style={{ margin:'0 0 24px', fontSize:17, fontWeight:700, color:'#111827' }}>
            {parking.kode_lokasi && (
              <span style={{ color:'#2563eb', fontFamily:'monospace', fontSize:14, marginRight:8 }}>
                {parking.kode_lokasi}
              </span>
            )}
            {parking.nama_lokasi}
          </p>

          <div style={{
            background:'#fef2f2', border:'1.5px solid #fecaca',
            borderRadius:12, padding:'14px 18px', textAlign:'left',
          }}>
            <p style={{ margin:'0 0 6px', fontSize:13, fontWeight:700, color:'#dc2626' }}>
              ⚠️ Perhatian
            </p>
            <p style={{ margin:0, fontSize:13, color:'#ef4444', lineHeight:1.6 }}>
              Tindakan ini <strong>tidak dapat dibatalkan</strong>. Semua data jenis kendaraan
              yang terkait dengan lokasi ini juga akan ikut terhapus dari database.
            </p>
          </div>
        </div>

        {/* FOOTER */}
        <div style={{
          padding:'16px 28px',
          borderTop:'1px solid #f3f4f6',
          background:'#f9fafb',
          display:'flex', gap:12,
        }}>
          <button onClick={onCancel} disabled={isLoading} style={{
            flex:1, padding:'12px', borderRadius:10,
            border:'1.5px solid #d1d5db', background:'#fff',
            color:'#374151', fontSize:14, fontWeight:600,
            cursor:'pointer', opacity: isLoading ? 0.5 : 1,
          }}>
            Batal
          </button>
          <button onClick={onConfirm} disabled={isLoading} style={{
            flex:1, padding:'12px', borderRadius:10,
            border:'none', background: isLoading ? '#fca5a5' : '#ef4444',
            color:'#fff', fontSize:14, fontWeight:700,
            cursor: isLoading ? 'not-allowed' : 'pointer',
            display:'flex', alignItems:'center', justifyContent:'center', gap:8,
            boxShadow:'0 4px 12px rgba(239,68,68,0.3)',
          }}>
            {isLoading ? (
              <svg style={{ animation:'spin 1s linear infinite', width:16, height:16 }} viewBox="0 0 24 24" fill="none">
                <style>{'@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}'}</style>
                <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="4" opacity="0.25"/>
                <path fill="white" opacity="0.75" d="M4 12a8 8 0 018-8v8H4z"/>
              </svg>
            ) : '🗑️'}
            Hapus Sekarang
          </button>
        </div>
      </div>
    </div>
  )
}
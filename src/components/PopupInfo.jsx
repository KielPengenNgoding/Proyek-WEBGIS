import { Popup } from 'react-leaflet'

/**
 * PopupInfo — menampilkan detail parkir di popup marker.
 *
 * Props tambahan untuk CRUD:
 *   onEdit   : (properties) => void  — buka form edit
 *   onDelete : (properties) => void  — buka konfirmasi hapus
 */
function PopupInfo({ properties: p, onEdit, onDelete }) {
  return (
    <Popup minWidth={220}>
      <div className="text-sm">
        {/* Nama */}
        <h3 className="font-bold text-base mb-1 text-blue-700 leading-tight">{p.nama_lokasi}</h3>
        <p className="text-xs text-gray-400 mb-2">{p.kode_lokasi}</p>

        {/* Tabel info */}
        <table className="w-full text-xs mb-3">
          <tbody>
            <tr>
              <td className="text-gray-500 pr-2 pb-0.5">Zona</td>
              <td className="pb-0.5">{p.nama_zona || '-'}</td>
            </tr>
            <tr>
              <td className="text-gray-500 pr-2 pb-0.5">Jenis</td>
              <td className="pb-0.5">{p.jenis_kendaraan || '-'}</td>
            </tr>
            <tr>
              <td className="text-gray-500 pr-2 pb-0.5">Tarif/jam</td>
              <td className="pb-0.5">
                {p.tarif_per_jam > 0 ? `Rp ${Number(p.tarif_per_jam).toLocaleString('id-ID')}` : 'Gratis'}
              </td>
            </tr>
            <tr>
              <td className="text-gray-500 pr-2 pb-0.5">Berbayar</td>
              <td className="pb-0.5">
                {p.fee_berbayar === true ? '✅ Ya' : p.fee_berbayar === false ? '❌ Tidak' : '-'}
              </td>
            </tr>
            <tr>
              <td className="text-gray-500 pr-2 pb-0.5">Kapasitas</td>
              <td className="pb-0.5">{p.kapasitas_total != null ? `${p.kapasitas_total} slot` : '-'}</td>
            </tr>
            <tr>
              <td className="text-gray-500 pr-2 pb-0.5">Status</td>
              <td className="pb-0.5">
                <span className={`font-semibold ${p.status === 'aktif' ? 'text-green-600' : 'text-red-500'}`}>
                  {p.status || '-'}
                </span>
              </td>
            </tr>
            {p.jarak_m != null && p.jarak_m > 0 && (
              <tr>
                <td className="text-gray-500 pr-2">Jarak</td>
                <td>{(p.jarak_m / 1000).toFixed(2)} km</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Tombol CRUD — hanya tampil jika callback diberikan */}
        {(onEdit || onDelete) && (
          <div className="flex gap-2 pt-2 border-t">
            {onEdit && (
              <button
                onClick={() => onEdit(p)}
                className="flex-1 text-xs bg-blue-600 hover:bg-blue-700 text-white font-medium py-1.5 rounded transition-colors"
              >
                ✏️ Edit
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(p)}
                className="flex-1 text-xs bg-red-500 hover:bg-red-600 text-white font-medium py-1.5 rounded transition-colors"
              >
                🗑️ Hapus
              </button>
            )}
          </div>
        )}
      </div>
    </Popup>
  )
}

export default PopupInfo
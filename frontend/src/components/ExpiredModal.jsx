export default function ExpiredModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-[350px] bg-white rounded-xl p-6 text-center shadow-xl">
        <h2 className="mb-2 text-lg font-bold text-red-600">
          Waktu Habis ❌
        </h2>

        <p className="mb-4 text-sm text-gray-600">
          Booking kamu sudah expired.
          <br />
          Silakan lakukan booking ulang.
        </p>

        <button
          onClick={onClose}
          className="px-4 py-2 text-white bg-blue-500 rounded-lg"
        >
          OK
        </button>
      </div>
    </div>
  );
}
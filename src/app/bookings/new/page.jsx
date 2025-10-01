// app/bookings/new/page.tsx
export default function NewBookingPage() {
  return (
    <div className="max-w-lg mx-auto bg-white shadow rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4">New Booking</h2>

      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Guest Name</label>
          <input type="text" className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Room</label>
          <select className="w-full border rounded px-3 py-2">
            <option>101</option>
            <option>102</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Check-in</label>
            <input type="date" className="w-full border rounded px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Check-out</label>
            <input type="date" className="w-full border rounded px-3 py-2" />
          </div>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Save Booking
        </button>
      </form>
    </div>
  );
}

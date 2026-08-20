import React, { useState } from 'react';
import { useLounge } from '../context/LoungeContext';
import { Reservation, SpotArea } from '../types';
import { formatMoney } from '../utils/formatters';
import { 
  Calendar, 
  Clock, 
  Users, 
  Phone, 
  Plus, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  BedDouble, 
  Flame, 
  Search,
  KeyRound,
  ArrowRight
} from 'lucide-react';

export const ReservationsManager: React.FC = () => {
  const { 
    reservations, 
    spots, 
    addReservation, 
    updateReservationStatus, 
    checkInReservation, 
    currency,
    setActiveTab,
    setSelectedSpotId
  } = useLounge();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<Reservation['status'] | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('+232 ');
  const [partySize, setPartySize] = useState(2);
  const [reservationDate, setReservationDate] = useState(new Date().toISOString().split('T')[0]);
  const [reservationTime, setReservationTime] = useState('20:00');
  const [spotArea, setSpotArea] = useState<SpotArea>('vip_lounge');
  const [assignedSpotId, setAssignedSpotId] = useState('');
  const [depositPaidSLE, setDepositPaidSLE] = useState(0);
  const [specialRequests, setSpecialRequests] = useState('');

  const filteredReservations = reservations.filter(res => {
    if (filterStatus !== 'all' && res.status !== filterStatus) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        res.guestName.toLowerCase().includes(q) ||
        res.guestPhone.includes(q) ||
        (res.specialRequests && res.specialRequests.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const availableSpotsForArea = spots.filter(s => s.area === spotArea && s.status === 'available');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addReservation({
      guestName: guestName.trim(),
      guestPhone: guestPhone.trim(),
      partySize,
      reservationDate,
      reservationTime,
      spotArea,
      spotId: assignedSpotId || undefined,
      depositPaidSLE,
      specialRequests: specialRequests.trim() || undefined,
      status: 'confirmed',
    });

    setIsAddModalOpen(false);
    setGuestName('');
    setGuestPhone('+232 ');
    setDepositPaidSLE(0);
    setSpecialRequests('');
  };

  const handleCheckInNow = (res: Reservation) => {
    // Find available spot in that area or use assigned
    const targetSpot = spots.find(s => s.id === res.spotId) || spots.find(s => res.spotArea && s.area === res.spotArea && s.status === 'available') || spots[0];
    if (targetSpot) {
      checkInReservation(res.id, targetSpot.id);
      setSelectedSpotId(targetSpot.id);
      setActiveTab('floor');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Add Button */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-amber-400" />
            <span>VIP Reservations & Guest House Bookings</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage advance table reservations, VIP gazebos, and Guest House room check-ins.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold px-4 py-2 rounded-lg shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Reservation</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search bookings by guest name, phone, or special requests..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              filterStatus === 'all' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
            }`}
          >
            All Bookings ({reservations.length})
          </button>
          <button
            onClick={() => setFilterStatus('confirmed')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              filterStatus === 'confirmed' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
            }`}
          >
            Confirmed
          </button>
          <button
            onClick={() => setFilterStatus('checked_in')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              filterStatus === 'checked_in' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
            }`}
          >
            Checked In
          </button>
        </div>
      </div>

      {/* Reservations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredReservations.map((res) => {
          const assignedSpot = spots.find(s => s.id === res.spotId);

          return (
            <div
              key={res.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-sm text-slate-100">{res.guestName}</h3>
                    <div className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                      <Phone className="w-3 h-3 text-emerald-400" />
                      <span className="font-mono">{res.guestPhone}</span>
                    </div>
                  </div>

                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${
                    res.status === 'confirmed'
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                      : res.status === 'checked_in'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                  }`}>
                    {res.status.replace('_', ' ')}
                  </span>
                </div>

                {/* Details Pill */}
                <div className="bg-slate-950 rounded-lg p-2.5 mt-3 space-y-1.5 text-xs text-slate-300 border border-slate-800/80">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-sky-400" /> Date:
                    </span>
                    <span className="font-bold">{(res.date || res.reservationDate)} at {(res.time || res.reservationTime)}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-amber-400" /> Party:
                    </span>
                    <span>{res.partySize} Guests</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Area / Space:</span>
                    <span className="capitalize text-amber-300 font-medium">
                      {assignedSpot ? assignedSpot.name : (res.spotArea ? res.spotArea.replace('_', ' ') : res.spotName || res.type || 'VIP Lounge')}
                    </span>
                  </div>

                  {((res.depositPaidSLE || res.depositSLE || 0) > 0) && (
                    <div className="flex items-center justify-between pt-1 border-t border-slate-800">
                      <span className="text-slate-400">Deposit Received:</span>
                      <span className="font-mono text-emerald-400 font-bold">
                        {formatMoney(res.depositPaidSLE || res.depositSLE || 0, currency)}
                      </span>
                    </div>
                  )}
                </div>

                {res.specialRequests && (
                  <div className="mt-2 text-xs bg-amber-950/20 text-amber-300/90 border border-amber-500/20 p-2 rounded">
                    <strong>VIP Request:</strong> {res.specialRequests}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                {res.status === 'confirmed' ? (
                  <button
                    onClick={() => handleCheckInNow(res)}
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>Check-In to Floor</span>
                  </button>
                ) : (
                  <span className="text-xs text-slate-500 italic">Guest already in lounge</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Reservation Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-100">Create New Reservation</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-200 text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Primary Guest Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Captain Conteh"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Phone Number (Sierra Leone)</label>
                <input
                  type="text"
                  required
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 font-mono focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Date</label>
                  <input
                    type="date"
                    value={reservationDate}
                    onChange={(e) => setReservationDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Time</label>
                  <input
                    type="time"
                    value={reservationTime}
                    onChange={(e) => setReservationTime(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Party Size</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={partySize}
                    onChange={(e) => setPartySize(parseInt(e.target.value) || 1)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Preferred Space</label>
                  <select
                    value={spotArea}
                    onChange={(e) => setSpotArea(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-amber-500"
                  >
                    <option value="vip_lounge">VIP Lounge</option>
                    <option value="rooftop_terrace">Rooftop Gazebo</option>
                    <option value="guest_suite">Guest House Suite</option>
                    <option value="garden_pavilion">Garden Pavilion</option>
                    <option value="main_bar">Bar Seating</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Advance Deposit (NLe, optional)</label>
                <input
                  type="number"
                  min="0"
                  value={depositPaidSLE}
                  onChange={(e) => setDepositPaidSLE(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 font-mono text-emerald-400 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Special VIP Requests & Notes</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Birthday celebration, prefer quiet corner, extra ice..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
                ></textarea>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg cursor-pointer"
                >
                  Confirm Reservation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

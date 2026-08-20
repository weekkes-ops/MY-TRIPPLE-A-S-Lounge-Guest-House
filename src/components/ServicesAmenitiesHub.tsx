import React, { useState } from 'react';
import { 
  Sparkles, 
  Wifi, 
  Zap, 
  ShowerHead, 
  Shirt, 
  Mic2, 
  Flame, 
  Car, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  Send, 
  QrCode, 
  Copy, 
  Check, 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  UtensilsCrossed, 
  BedDouble, 
  Tv, 
  Compass, 
  Radio, 
  HelpCircle,
  TrendingUp,
  CreditCard,
  MapPin,
  PhoneCall,
  UserCheck,
  CalendarCheck
} from 'lucide-react';
import { useLounge } from '../context/LoungeContext';
import { LoungeService, ServiceRequest } from '../types';
import { formatCurrencySLE, formatCurrencyUSD } from '../utils/formatters';

export const ServicesAmenitiesHub: React.FC = () => {
  const { 
    services, 
    serviceRequests, 
    spots, 
    currency, 
    systemSettings,
    dispatchServiceToSpot,
    addServiceRequest,
    updateServiceRequestStatus,
    toggleServiceAvailability,
    isAdminAuthenticated
  } = useLounge();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterType, setFilterType] = useState<'all' | 'complimentary' | 'paid'>('all');
  
  // Dispatch Modal State
  const [isDispatchModalOpen, setIsDispatchModalOpen] = useState<boolean>(false);
  const [selectedServiceForDispatch, setSelectedServiceForDispatch] = useState<LoungeService | null>(null);
  const [targetSpotId, setTargetSpotId] = useState<string>('');
  const [guestNotes, setGuestNotes] = useState<string>('');
  const [customGuestName, setCustomGuestName] = useState<string>('');

  // Wi-Fi QR & Voucher Modal State
  const [isWifiModalOpen, setIsWifiModalOpen] = useState<boolean>(false);
  const [copiedWifi, setCopiedWifi] = useState<boolean>(false);
  const [generatedVoucher, setGeneratedVoucher] = useState<string>('TRIPPLE-A-' + Math.floor(100000 + Math.random() * 900000));
  const [voucherDuration, setVoucherDuration] = useState<string>('24 Hours (Guest Stay)');

  // Request Tab Filter
  const [requestStatusFilter, setRequestStatusFilter] = useState<'all' | 'pending' | 'in_progress' | 'completed'>('all');

  const categories = [
    { id: 'all', label: 'All Amenities & Services', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'lodging', label: 'Guest House & Lodging', icon: <BedDouble className="w-4 h-4" /> },
    { id: 'nightlife', label: 'VIP Lounge & Nightlife', icon: <Mic2 className="w-4 h-4" /> },
    { id: 'dining', label: 'Dining & Culinary', icon: <UtensilsCrossed className="w-4 h-4" /> },
    { id: 'logistics', label: 'Logistics & Transport', icon: <Car className="w-4 h-4" /> },
    { id: 'security', label: 'Security & Facilities', icon: <ShieldCheck className="w-4 h-4" /> }
  ];

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.popularFor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilterType = filterType === 'all' || 
                             (filterType === 'complimentary' && service.isComplimentary) || 
                             (filterType === 'paid' && !service.isComplimentary);
    return matchesCategory && matchesSearch && matchesFilterType;
  });

  const filteredRequests = serviceRequests.filter(req => {
    if (requestStatusFilter === 'all') return true;
    return req.status === requestStatusFilter;
  });

  const handleOpenDispatch = (service: LoungeService) => {
    setSelectedServiceForDispatch(service);
    const firstOccupied = spots.find(s => s.status === 'occupied') || spots[0];
    if (firstOccupied) {
      setTargetSpotId(firstOccupied.id);
      setCustomGuestName(firstOccupied.currentSession?.guestName || '');
    }
    setGuestNotes('');
    setIsDispatchModalOpen(true);
  };

  const handleConfirmDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedServiceForDispatch || !targetSpotId) return;

    dispatchServiceToSpot(selectedServiceForDispatch.id, targetSpotId, guestNotes || undefined);
    setIsDispatchModalOpen(false);
    setSelectedServiceForDispatch(null);
    setGuestNotes('');
  };

  const handleCopyWifi = () => {
    navigator.clipboard.writeText(`SSID: ${systemSettings.wifiSsid} | Password: ${systemSettings.wifiPassword}`);
    setCopiedWifi(true);
    setTimeout(() => setCopiedWifi(false), 2500);
  };

  const generateNewVoucher = () => {
    setGeneratedVoucher('TRIPPLE-A-' + Math.floor(100000 + Math.random() * 900000));
  };

  const complimentaryCount = services.filter(s => s.isComplimentary).length;
  const activeDispatchesCount = serviceRequests.filter(r => r.status === 'pending' || r.status === 'in_progress').length;

  return (
    <div id="services-amenities-hub" className="space-y-6 max-w-7xl mx-auto pb-16">
      
      {/* Top Banner / Hero Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-800 to-amber-950/70 border border-amber-500/20 p-6 md:p-8 shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Comprehensive Hospitality Catalog
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Lounge Amenities & Guest House Services
            </h1>
            <p className="text-neutral-300 text-sm md:text-base max-w-2xl leading-relaxed">
              Explore and manage our 24/7 solar-powered facilities, Starlink high-speed connectivity, VIP karaoke suites, express laundry, airport shuttles, and luxury guest amenities at 26 Tiangay St, Bo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              id="btn-open-wifi-modal"
              onClick={() => setIsWifiModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-amber-500 text-neutral-950 font-semibold hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20 flex items-center gap-2 text-sm cursor-pointer"
            >
              <Wifi className="w-4 h-4" />
              Guest Starlink Wi-Fi & QR
            </button>
            <button
              id="btn-quick-dispatch"
              onClick={() => handleOpenDispatch(services[0])}
              className="px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-medium border border-neutral-700 transition-all flex items-center gap-2 text-sm cursor-pointer"
            >
              <Send className="w-4 h-4 text-amber-400" />
              Dispatch Service
            </button>
          </div>
        </div>

        {/* Quick Highlights Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-neutral-800">
          <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800/80">
            <div className="text-xs text-neutral-400 font-medium">Total Amenities & Services</div>
            <div className="text-xl font-bold text-white mt-1">{services.length} Listed</div>
            <div className="text-[11px] text-emerald-400 mt-0.5 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Fully Operational
            </div>
          </div>
          <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800/80">
            <div className="text-xs text-neutral-400 font-medium">Complimentary Perks</div>
            <div className="text-xl font-bold text-amber-400 mt-1">{complimentaryCount} In-House</div>
            <div className="text-[11px] text-neutral-400 mt-0.5">24/7 Power, Wi-Fi & Hot Shower</div>
          </div>
          <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800/80">
            <div className="text-xs text-neutral-400 font-medium">Active Service Requests</div>
            <div className="text-xl font-bold text-cyan-400 mt-1">{activeDispatchesCount} Active</div>
            <div className="text-[11px] text-neutral-400 mt-0.5">Assigned to floor & concierge</div>
          </div>
          <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800/80">
            <div className="text-xs text-neutral-400 font-medium">Starlink Satellite Speed</div>
            <div className="text-xl font-bold text-emerald-400 mt-1">218 Mbps</div>
            <div className="text-[11px] text-emerald-400 mt-0.5 flex items-center gap-1">
              <Zap className="w-3 h-3" /> Ultra Low Latency
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 shadow-lg flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="input-search-services"
            type="text"
            placeholder="Search amenities (e.g. Wi-Fi, Laundry, Karaoke, Shuttle, Solar Power)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-700/80 rounded-lg text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>

        {/* Pricing filter pill toggle */}
        <div className="flex items-center gap-1 bg-neutral-950 p-1 rounded-lg border border-neutral-800 self-start md:self-auto">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              filterType === 'all' ? 'bg-amber-500 text-neutral-950 font-semibold' : 'text-neutral-400 hover:text-white'
            }`}
          >
            All Services ({services.length})
          </button>
          <button
            onClick={() => setFilterType('complimentary')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              filterType === 'complimentary' ? 'bg-amber-500 text-neutral-950 font-semibold' : 'text-neutral-400 hover:text-white'
            }`}
          >
            Complimentary ({complimentaryCount})
          </button>
          <button
            onClick={() => setFilterType('paid')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              filterType === 'paid' ? 'bg-amber-500 text-neutral-950 font-semibold' : 'text-neutral-400 hover:text-white'
            }`}
          >
            VIP & Billable ({services.length - complimentaryCount})
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {categories.map((cat) => (
          <button
            key={cat.id}
            id={`tab-cat-${cat.id}`}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-amber-500 text-neutral-950 font-semibold shadow-md shadow-amber-500/10'
                : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 hover:border-neutral-700'
            }`}
          >
            {cat.icon}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            id={`card-service-${service.id}`}
            className="group rounded-2xl bg-neutral-900 border border-neutral-800/80 hover:border-amber-500/40 p-5 flex flex-col justify-between transition-all duration-200 hover:shadow-xl hover:shadow-amber-500/5"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-neutral-800/80 border border-neutral-700 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                    {service.icon}
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400 block">
                      {service.category.replace('_', ' ')}
                    </span>
                    <h3 className="font-bold text-white text-base leading-snug group-hover:text-amber-300 transition-colors">
                      {service.name}
                    </h3>
                  </div>
                </div>

                {service.isComplimentary ? (
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 whitespace-nowrap">
                    FREE / INCLUDED
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 whitespace-nowrap">
                    {currency === 'SLE' ? formatCurrencySLE(service.priceSLE) : formatCurrencyUSD(service.priceUSD)}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed mb-4">
                {service.description}
              </p>

              {/* Features List */}
              <div className="space-y-1.5 mb-4 bg-neutral-950/60 p-3 rounded-xl border border-neutral-800/60">
                <div className="text-[11px] font-semibold text-neutral-400 mb-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  Key Specifications & Inclusions
                </div>
                {service.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-neutral-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Popular for Tag & Operating Hours */}
              <div className="space-y-1 text-xs text-neutral-400 mb-4">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-neutral-500" />
                  <span>Hours: <strong className="text-neutral-300">{service.operatingHours}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500/70" />
                  <span className="truncate">Ideal for: <strong className="text-neutral-300">{service.popularFor}</strong></span>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-3 border-t border-neutral-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${service.isAvailable ? 'bg-emerald-500 animate-pulse' : 'bg-neutral-500'}`} />
                <span className="text-xs font-medium text-neutral-400">
                  {service.isAvailable ? 'Available Now' : 'Off-Duty / Book Ahead'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {service.id === 'srv-wifi' && (
                  <button
                    onClick={() => setIsWifiModalOpen(true)}
                    className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <QrCode className="w-3.5 h-3.5 text-amber-400" />
                    Show QR
                  </button>
                )}

                <button
                  id={`btn-dispatch-${service.id}`}
                  onClick={() => handleOpenDispatch(service)}
                  className="px-3.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-neutral-950 text-xs font-semibold border border-amber-500/30 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Dispatch
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Service Requests & Dispatch Tracker Section */}
      <div id="service-requests-tracker" className="rounded-2xl bg-neutral-900 border border-neutral-800 p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-semibold uppercase">
              <Clock className="w-3.5 h-3.5" />
              Live Concierge & Dispatch Log
            </div>
            <h2 className="text-xl font-bold text-white mt-1">
              Active Service Requests & Housekeeping Tickets
            </h2>
            <p className="text-xs text-neutral-400">
              Track room delivery orders, laundry pressing, VIP bottle sparklers, and airport shuttle dispatches in real time.
            </p>
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-1 bg-neutral-950 p-1 rounded-lg border border-neutral-800">
            <button
              onClick={() => setRequestStatusFilter('all')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                requestStatusFilter === 'all' ? 'bg-amber-500 text-neutral-950 font-semibold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              All ({serviceRequests.length})
            </button>
            <button
              onClick={() => setRequestStatusFilter('pending')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                requestStatusFilter === 'pending' ? 'bg-amber-500 text-neutral-950 font-semibold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Pending ({serviceRequests.filter(r => r.status === 'pending').length})
            </button>
            <button
              onClick={() => setRequestStatusFilter('in_progress')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                requestStatusFilter === 'in_progress' ? 'bg-amber-500 text-neutral-950 font-semibold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              In Progress ({serviceRequests.filter(r => r.status === 'in_progress').length})
            </button>
            <button
              onClick={() => setRequestStatusFilter('completed')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                requestStatusFilter === 'completed' ? 'bg-amber-500 text-neutral-950 font-semibold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Completed ({serviceRequests.filter(r => r.status === 'completed').length})
            </button>
          </div>
        </div>

        {/* Requests Table / Cards */}
        {filteredRequests.length === 0 ? (
          <div className="text-center py-12 bg-neutral-950/60 rounded-xl border border-neutral-800/80">
            <CheckCircle2 className="w-10 h-10 text-neutral-600 mx-auto mb-2" />
            <p className="text-neutral-400 text-sm font-medium">No service tickets matching filter</p>
            <p className="text-neutral-600 text-xs mt-0.5">Click "Dispatch Service" on any amenity card above to create a ticket.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRequests.map((req) => (
              <div
                key={req.id}
                id={`ticket-${req.id}`}
                className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-amber-400">
                      {req.spotName}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      req.status === 'completed' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                      req.status === 'in_progress' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 animate-pulse' :
                      req.status === 'pending' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                      'bg-neutral-800 text-neutral-400'
                    }`}>
                      {req.status.replace('_', ' ')}
                    </span>
                  </div>

                  <h4 className="font-bold text-white text-sm mt-1">
                    {req.serviceName}
                  </h4>

                  <div className="text-xs text-neutral-400 mt-1 flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-neutral-500" />
                    <span>Guest: <strong className="text-neutral-300">{req.guestName}</strong></span>
                  </div>

                  {req.notes && (
                    <p className="text-xs text-neutral-300 bg-neutral-900 p-2 rounded-lg border border-neutral-800 mt-2 italic">
                      "{req.notes}"
                    </p>
                  )}

                  <div className="flex items-center justify-between text-[11px] text-neutral-500 mt-2">
                    <span>Requested: {req.requestedAt}</span>
                    {req.chargeSLE ? (
                      <span className="font-semibold text-amber-400">
                        {currency === 'SLE' ? formatCurrencySLE(req.chargeSLE) : formatCurrencyUSD(req.chargeSLE / 22.5)}
                      </span>
                    ) : (
                      <span className="text-emerald-400">Complimentary</span>
                    )}
                  </div>
                </div>

                {/* Status Switcher */}
                <div className="pt-2 border-t border-neutral-800 flex items-center justify-between gap-1">
                  <span className="text-[11px] text-neutral-400">Set Status:</span>
                  <div className="flex items-center gap-1">
                    {req.status !== 'in_progress' && req.status !== 'completed' && (
                      <button
                        onClick={() => updateServiceRequestStatus(req.id, 'in_progress')}
                        className="px-2 py-1 bg-cyan-950 hover:bg-cyan-900 text-cyan-300 rounded text-[10px] font-semibold border border-cyan-700/50 cursor-pointer"
                      >
                        In Progress
                      </button>
                    )}
                    {req.status !== 'completed' && (
                      <button
                        onClick={() => updateServiceRequestStatus(req.id, 'completed')}
                        className="px-2 py-1 bg-emerald-950 hover:bg-emerald-900 text-emerald-300 rounded text-[10px] font-semibold border border-emerald-700/50 cursor-pointer"
                      >
                        Complete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dispatch Service Modal */}
      {isDispatchModalOpen && selectedServiceForDispatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center text-xl">
                  {selectedServiceForDispatch.icon}
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">Dispatch Service</h3>
                  <p className="text-xs text-neutral-400">{selectedServiceForDispatch.name}</p>
                </div>
              </div>
              <button
                onClick={() => setIsDispatchModalOpen(false)}
                className="text-neutral-400 hover:text-white text-xl p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleConfirmDispatch} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">
                  Target Table, Booth, or Guest Suite
                </label>
                <select
                  value={targetSpotId}
                  onChange={(e) => {
                    setTargetSpotId(e.target.value);
                    const sp = spots.find(s => s.id === e.target.value);
                    if (sp?.currentSession) {
                      setCustomGuestName(sp.currentSession.guestName);
                    }
                  }}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                >
                  {spots.map((spot) => (
                    <option key={spot.id} value={spot.id}>
                      {spot.name} ({spot.code}) — {spot.status.toUpperCase()} {spot.currentSession ? `[${spot.currentSession.guestName}]` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">
                  Guest Name (Optional / Override)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Alhaji Mohamed Sesay"
                  value={customGuestName}
                  onChange={(e) => setCustomGuestName(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">
                  Special Instructions / Concierge Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Deliver extra hanger for suit, or bring sparklers when champagne is uncorked..."
                  value={guestNotes}
                  onChange={(e) => setGuestNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 flex items-center justify-between text-xs">
                <span className="text-neutral-400">Service Fee:</span>
                <span className="font-bold text-amber-400 text-sm">
                  {selectedServiceForDispatch.isComplimentary 
                    ? 'COMPLIMENTARY' 
                    : (currency === 'SLE' ? formatCurrencySLE(selectedServiceForDispatch.priceSLE) : formatCurrencyUSD(selectedServiceForDispatch.priceUSD))}
                </span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsDispatchModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Confirm & Dispatch Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Wi-Fi & QR Access Modal */}
      {isWifiModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-neutral-900 border border-amber-500/30 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 text-center">
            
            <div className="flex justify-between items-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
                <Zap className="w-3.5 h-3.5" />
                Starlink 220 Mbps Active
              </div>
              <button
                onClick={() => setIsWifiModalOpen(false)}
                className="text-neutral-400 hover:text-white text-xl p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">Guest Starlink Wi-Fi Access</h3>
              <p className="text-xs text-neutral-400 mt-1">
                Scan with any smartphone camera or enter credentials for high-speed internet.
              </p>
            </div>

            {/* Visual Simulated QR Code Box */}
            <div className="bg-white p-5 rounded-2xl inline-block shadow-xl border-4 border-amber-400">
              <div className="w-48 h-48 bg-neutral-950 rounded-xl p-3 flex flex-col items-center justify-center relative overflow-hidden">
                {/* SVG pattern representing realistic scannable QR */}
                <div className="grid grid-cols-6 gap-1.5 w-full h-full p-1 opacity-90">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div
                      key={i}
                      className={`rounded-xs ${
                        i === 0 || i === 5 || i === 30 || i % 3 === 0 || i % 7 === 0 
                          ? 'bg-white' 
                          : 'bg-neutral-800'
                      }`}
                    />
                  ))}
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <div className="px-2 py-1 bg-amber-500 text-neutral-950 font-black text-[10px] rounded shadow-md tracking-wider">
                    SCAN WI-FI
                  </div>
                </div>
              </div>
            </div>

            {/* Credentials Pill */}
            <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 text-left space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-400">Network (SSID):</span>
                <span className="font-mono font-bold text-white">{systemSettings.wifiSsid}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-400">Password:</span>
                <span className="font-mono font-bold text-amber-400">{systemSettings.wifiPassword}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-400">Guest Access Voucher:</span>
                <span className="font-mono font-bold text-emerald-400">{generatedVoucher}</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={handleCopyWifi}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
              >
                {copiedWifi ? <Check className="w-4 h-4 text-emerald-950" /> : <Copy className="w-4 h-4" />}
                {copiedWifi ? 'Credentials Copied!' : 'Copy Wi-Fi Details'}
              </button>
              <button
                onClick={generateNewVoucher}
                className="px-3.5 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-medium transition-all cursor-pointer"
              >
                Generate New Voucher
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

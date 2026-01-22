import React, { useState, useEffect } from 'react';
import {
  Search,
  Mic,
  Camera,
  MoreVertical,
  Globe,
  Navigation,
  Star,
  Bookmark,
  Share2,
  Phone,
  ChevronRight,
  Play,
  Map as MapIcon,
  Image as ImageIcon,
  Newspaper,
  MoreHorizontal,
} from 'lucide-react';

const RoundedButton = ({ icon, label, onClick }) => (
  <div
    className="flex items-center gap-2 px-4 py-2 border border-[#3c4043] rounded-full cursor-pointer hover:bg-[#303134] transition-colors shrink-0"
    onClick={onClick}
  >
    <div className="text-[#8ab4f8]">{icon}</div>
    <span className="text-[13px] text-[#8ab4f8] font-medium">{label}</span>
  </div>
);

const DynamicGoogleSearch = () => {
  const [searchQuery, setSearchQuery] = useState(
    'seo discovery private limited',
  );
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedListing, setSelectedListing] = useState(null);
  const [error, setError] = useState(null);

  // API Base URL
  const API_BASE = 'http://192.168.1.3:5000/api';

  // Fetch all listings
  const fetchListings = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/listings`);
      const data = await res.json();
      if (data.success) {
        setListings(data.data);
        // Auto-select first listing or search matching one
        if (data.data.length > 0) {
          const match = data.data.find((listing) =>
            listing.businessName
              .toLowerCase()
              .includes(searchQuery.toLowerCase()),
          );
          setSelectedListing(match || data.data[0]);
        }
      }
    } catch (err) {
      setError('Failed to fetch listings');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Search listings
  const handleSearch = async (e) => {
    if (e.key === 'Enter') {
      setLoading(true);
      try {
        const res = await fetch(
          `${API_BASE}/listings?search=${encodeURIComponent(searchQuery)}`,
        );
        const data = await res.json();
        if (data.success) {
          setListings(data.data);
          setSelectedListing(data.data[0] || null);
        }
      } catch (err) {
        setError('Search failed');
      } finally {
        setLoading(false);
      }
    }
  };

  // Load data on mount
  useEffect(() => {
    fetchListings();
  }, []);

  // Render stars for rating
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={13}
        fill={i < Math.floor(rating) ? 'currentColor' : 'none'}
        strokeWidth={i < Math.floor(rating) ? 0 : 2}
        className="text-[#fbbc04]"
      />
    ));
  };

  // Render social platforms
  const renderSocialIcon = (platform) => {
    const bgColor =
      {
        linkedin: '#0077b5',
        instagram: 'from-yellow-400 via-red-500 to-purple-600',
      }[platform] || '#3b82f6';

    return (
      <div
        className={`w-7 h-7 ${
          typeof bgColor === 'string' && bgColor.includes('gradient')
            ? `bg-gradient-to-tr ${bgColor}`
            : `bg-[${bgColor}]`
        } rounded-full flex items-center justify-center overflow-hidden shrink-0`}
      >
        <span className="w-4 h-4 bg-white rounded-sm"></span>
      </div>
    );
  };

  if (loading && !listings.length) {
    return (
      <div className="bg-[#171717] min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-[#171717] min-h-screen text-[#bdc1c6] font-sans selection:bg-[#4d5156]">
      {/* HEADER SECTION */}
      <header className="pt-6 border-b border-[#3c4043] sticky top-0 bg-[#171717] z-50">
        <div className="max-w-[1500px] mx-auto px-8">
          <div className="flex items-center gap-8 mb-4">
            <h1 className="text-white text-2xl font-semibold cursor-pointer shrink-0">
              Google
            </h1>

            {/* Search Bar */}
            <div className="flex-1 max-w-[692px] relative">
              <div className="flex items-center bg-[#303134] h-11 px-5 rounded-full shadow-md">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearch}
                  placeholder="Search Google or type a web address"
                  className="w-full bg-transparent text-white outline-none text-[16px]"
                />
                <div className="flex items-center gap-4 text-[#8ab4f8] ml-3 shrink-0">
                  <div className="h-6 w-[1px] bg-[#3c4043] mr-1"></div>
                  <Mic size={20} className="cursor-pointer" />
                  <Camera size={20} className="cursor-pointer" />
                  <Search
                    size={20}
                    className="cursor-pointer"
                    onClick={handleSearch}
                  />
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4 ml-auto text-white opacity-80">
              <div className="p-2 hover:bg-[#303134] rounded-full cursor-pointer">
                <MoreHorizontal size={20} />
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 cursor-pointer"></div>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="flex items-center gap-6 text-[14px] ml-[115px] pb-3 overflow-x-auto whitespace-nowrap">
            <div className="flex items-center gap-1.5 cursor-pointer text-[#8ab4f8]">
              <span className="font-medium">AI Mode</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-pointer text-[#8ab4f8] border-b-2 border-[#8ab4f8] pb-3 px-1">
              <span className="font-medium">All</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-pointer hover:text-white transition-colors">
              <ImageIcon size={16} /> <span>Images</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-pointer hover:text-white transition-colors">
              <MapIcon size={16} /> <span>Map</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-pointer hover:text-white transition-colors">
              <Play size={16} /> <span>Video</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-pointer hover:text-white transition-colors">
              <Newspaper size={16} /> <span>News</span>
            </div>
            <div className="ml-auto text-[#9aa0a6] cursor-pointer hover:text-white">
              Tools
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-[1500px] mx-auto py-8 px-8 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* LEFT: Search Results */}
        <div className="lg:col-span-8 space-y-10">
          {error && (
            <div className="bg-red-900/50 border border-red-500 p-4 rounded-lg text-red-200">
              {error}
            </div>
          )}

          {selectedListing ? (
            <section>
              {/* Website Info */}
              {selectedListing.website?.url && (
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center overflow-hidden shrink-0">
                    <Globe size={14} className="text-black" />
                  </div>
                  <div className="text-[14px]">
                    <p className="text-[#e8eaed]">
                      {selectedListing.website.displayUrl ||
                        selectedListing.website.url}
                    </p>
                    {selectedListing.website.hindiLink && (
                      <p className="text-[#9aa0a6]">
                        {selectedListing.website.url}{' '}
                        <span className="text-[#8ab4f8] cursor-pointer ml-1">
                          › Click to view in Hindi
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Business Title */}
              <h2 className="text-[22px] text-[#8ab4f8] hover:underline cursor-pointer leading-tight mb-1">
                {selectedListing.businessName}
              </h2>

              {/* Description */}
              <p className="text-[14px] text-[#bdc1c6] leading-relaxed max-w-[600px]">
                {selectedListing.metaDescription ||
                  `${selectedListing.businessType} in ${selectedListing.location?.address?.city}`}
              </p>

              {/* Sitelinks */}
              {selectedListing.sitelinks?.length > 0 && (
                <div className="mt-6 max-w-[600px]">
                  {selectedListing.sitelinks.map((item, index) => (
                    <div
                      key={index}
                      className="group cursor-pointer border-t border-[#3c4043] py-4 pr-4 first:border-t-0"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[#8ab4f8] text-[18px] group-hover:underline block">
                            {item.title}
                          </span>
                          <p className="text-[14px] text-[#bdc1c6] mt-1 leading-snug">
                            {item.description}
                          </p>
                        </div>
                        <ChevronRight
                          size={18}
                          className="text-[#9aa0a6] shrink-0"
                        />
                      </div>
                    </div>
                  ))}
                  <div className="pt-2">
                    <span className="text-[#8ab4f8] text-[14px] hover:underline cursor-pointer">
                      More results from {selectedListing.website?.displayUrl} »
                    </span>
                  </div>
                </div>
              )}

              {/* Social Profiles */}
              {selectedListing.socialProfiles?.map((profile, index) => (
                <div key={index} className="mt-8">
                  <div className="flex items-center gap-2 mb-2">
                    {renderSocialIcon(profile.platform)}
                    <div className="text-[14px]">
                      <p className="text-[#e8eaed]">
                        {profile.platform.charAt(0).toUpperCase() +
                          profile.platform.slice(1)}{' '}
                        › {profile.username}
                      </p>
                      <p className="text-[#9aa0a6]">{profile.followers}</p>
                    </div>
                    <MoreVertical
                      size={16}
                      className="text-[#9aa0a6] ml-auto cursor-pointer"
                    />
                  </div>
                  <h2 className="text-[22px] text-[#8ab4f8] hover:underline cursor-pointer leading-tight mb-1">
                    {profile.username}
                  </h2>
                </div>
              ))}
            </section>
          ) : (
            <div className="text-center py-20 text-[#9aa0a6]">
              {loading
                ? 'Searching...'
                : 'No results found. Try adding data via POST /api/listings'}
            </div>
          )}
        </div>

        {/* RIGHT: Knowledge Panel */}
        <div className="lg:col-span-4 max-w-[370px]">
          {selectedListing && (
            <div className="sticky top-36">
              {/* Images Section */}
              <div className="grid grid-cols-12 gap-0.5 h-[160px] rounded-t-2xl overflow-hidden">
                <div className="col-span-7 relative group cursor-pointer">
                  <img
                    src={
                      selectedListing.images?.primaryImage?.url ||
                      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400'
                    }
                    className="w-full h-full object-cover"
                    alt="Office"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/40 py-1 text-center">
                    <span className="text-white text-[12px] font-medium">
                      View Photos
                    </span>
                  </div>
                </div>
                <div className="col-span-5 grid grid-rows-2 gap-0.5">
                  <div className="relative overflow-hidden cursor-pointer group bg-[#303134]">
                    <img
                      src={
                        selectedListing.images?.mapImage?.url ||
                        'https://via.placeholder.com/200x100/303134/9aa0a6?text=Map'
                      }
                      className="w-full h-full object-cover opacity-80"
                      alt="Map"
                    />
                  </div>
                  <div className="relative cursor-pointer group overflow-hidden">
                    <img
                      src={
                        selectedListing.images?.officeImages?.[1]?.url ||
                        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200'
                      }
                      className="w-full h-full object-cover"
                      alt="Outside"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-black/40 py-1 text-center">
                      <span className="text-white text-[11px] font-medium">
                        View Outside
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Info */}
              <div className="pt-4 bg-[#202124] rounded-b-2xl p-6">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-[24px] text-white font-normal leading-tight">
                    {selectedListing.displayName}
                  </h2>
                  <MoreVertical
                    size={18}
                    className="text-[#9aa0a6] cursor-pointer"
                  />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-2 text-[14px]">
                  <span className="text-white">
                    {selectedListing.reviews?.rating || 0}
                  </span>
                  <div className="flex text-[#fbbc04]">
                    {renderStars(selectedListing.reviews?.rating || 0)}
                  </div>
                  <span className="text-[#8ab4f8] hover:underline cursor-pointer ml-1">
                    {selectedListing.reviews?.totalReviews || 0}{' '}
                    {selectedListing.reviews?.source || 'Reviews'}
                  </span>
                </div>

                <p className="text-[14px] text-[#bdc1c6] mb-6">
                  {selectedListing.businessType} in{' '}
                  {selectedListing.location?.address?.city},{' '}
                  {selectedListing.location?.address?.state}
                </p>

                {/* Action Buttons */}
                <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
                  <RoundedButton icon={<Globe size={16} />} label="Website" />
                  <RoundedButton
                    icon={<Navigation size={16} />}
                    label="Directions"
                  />
                  <RoundedButton icon={<Star size={16} />} label="Reviews" />
                </div>
                <div className="flex gap-2">
                  <RoundedButton icon={<Bookmark size={16} />} label="Save" />
                  <RoundedButton icon={<Share2 size={16} />} label="Share" />
                  <RoundedButton icon={<Phone size={16} />} label="Call" />
                </div>

                {/* Contact Info */}
                <div className="mt-8 space-y-4 text-[14px] border-t border-[#3c4043] pt-6">
                  <p className="leading-snug">
                    <span className="text-white font-bold">Address: </span>
                    <span className="text-[#bdc1c6] block">
                      {selectedListing.location?.address?.fullAddress ||
                        `${selectedListing.location?.address?.street || ''}, ${selectedListing.location?.address?.city || ''}`}
                    </span>
                  </p>
                  {selectedListing.contact?.phone && (
                    <p>
                      <span className="text-white font-bold">Phone: </span>
                      <span className="text-[#8ab4f8] hover:underline cursor-pointer">
                        {selectedListing.contact.phone}
                      </span>
                    </p>
                  )}
                  <div className="flex items-center gap-1 group cursor-pointer">
                    <span className="text-white font-bold">Hours: </span>
                    <span className="text-[#81c995]">
                      {selectedListing.openingHours?.isOpen24Hours
                        ? 'Open 24 hours a day'
                        : selectedListing.openingHours?.displayText ||
                          'View hours'}
                    </span>
                    <ChevronRight
                      size={14}
                      className="text-[#9aa0a6] group-hover:translate-x-0.5 transition-transform"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default DynamicGoogleSearch;

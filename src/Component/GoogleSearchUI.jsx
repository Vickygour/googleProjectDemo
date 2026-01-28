import React, { useState, useEffect } from "react";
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
} from "lucide-react";
import { useNavigate } from 'react-router-dom';




const RoundedButton = ({ icon, label, onClick }) => (
  <button
    className="flex items-center gap-2 px-4 py-2 border border-[#5f6368] rounded-full cursor-pointer hover:bg-[#303134] transition-colors shrink-0 text-[13px] text-[#e8eaed] font-normal"
    onClick={onClick}
  >
    <div className="text-[#e8eaed]">{icon}</div>
    <span>{label}</span>
  </button>
);

const DynamicGoogleSearch = () => {
  const [searchQuery, setSearchQuery] = useState(
    "seo discovery private limited",
  );
const navigate = useNavigate();

  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedListing, setSelectedListing] = useState(null);
  const [error, setError] = useState(null);

  // API Base URL
  const API_BASE = 'http://googlebackend-production-9483.up.railway.app/api';

  // Fetch all listings
  const fetchListings = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/listings`);
      const data = await res.json();
      if (data.success) {
        setListings(data.data);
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
      setError("Failed to fetch listings");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Search listings
  const handleSearch = async (e) => {
    if (e.key === "Enter") {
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
        setError("Search failed");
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
        size={12}
        fill={i < Math.floor(rating) ? "#fbbc04" : "none"}
        strokeWidth={i < Math.floor(rating) ? 0 : 2}
        className="text-[#fbbc04]"
      />
    ));
  };

  // Render social platforms
  const renderSocialIcon = (platform) => {
    const colors = {
      linkedin: "#0077b5",
      instagram: "#E4405F",
    };

    return (
      <div
        className="w-[26px] h-[26px] rounded-full flex items-center justify-center shrink-0"
        style={{ backgroundColor: colors[platform] || "#3b82f6" }}
      >
        <div className="w-[14px] h-[14px] bg-white rounded-sm"></div>
      </div>
    );
  };

  if (loading && !listings.length) {
    return (
      <div className="bg-[#202124] min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-[#202124] min-h-screen text-[#bdc1c6] font-arial selection:bg-[#4d5156]">
      {/* HEADER SECTION */}
      <header className="border-b border-[#3c4043] sticky top-0 bg-[#202124] z-50">
        {/* Top Bar */}
        <div className="max-w-[1640px] mx-auto px-5">
          <div className="flex items-center gap-6 pt-5 pb-3">
            {/* Google Logo */}
            <div className="shrink-0">
              <span className="text-white text-[28px] font-normal tracking-tight">
                Google
              </span>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-[692px]">
              <div className="flex items-center bg-[#303134] h-[50px] px-6 rounded-full border border-[#5f6368] hover:border-[#5f6368] focus-within:bg-[#303134] focus-within:shadow-[0_1px_6px_rgba(32,33,36,0.28)]">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearch}
                  placeholder="Search Google or type a web address"
                  className="w-full bg-transparent text-white outline-none text-[16px] placeholder:text-[#9aa0a6]"
                />
                <div className="flex items-center gap-5 ml-3 shrink-0">
                  <div className="h-[24px] w-[1px] bg-[#5f6368]"></div>
                  <Mic
                    size={20}
                    className="cursor-pointer text-[#9aa0a6] hover:text-white"
                  />
                  <Camera
                    size={20}
                    className="cursor-pointer text-[#9aa0a6] hover:text-white"
                  />
                  <Search
                    size={20}
                    className="cursor-pointer text-[#8ab4f8]"
                    onClick={handleSearch}
                  />
                </div>
              </div>
            </div>

            {/* Right Side Icons */}
            <div className="hidden md:flex items-center gap-4 ml-auto">
              <div className="p-2 hover:bg-[#303134] rounded-full cursor-pointer">
                <MoreHorizontal size={20} className="text-[#9aa0a6]" />
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#8ab4f8] to-[#4285f4] cursor-pointer"></div>
            </div>
          </div>
        </div>
        <div className="max-w-[1440px] mx-auto px-5">
          {/* Navigation Menu */}
          <div className="flex items-center gap-6 text-[17px] p-[20px] overflow-x-auto">
            <div className="flex items-center gap-2 cursor-pointer text-[#e8eaed] hover:text-white px-1">
              <span className="font-normal">AI Mode</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer text-[#8ab4f8] border-b-[3px] border-[#8ab4f8] pb-[14px] px-1 -mb-[14px]">
              <span className="font-medium">All</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer text-[#e8eaed] hover:text-white px-1">
              <ImageIcon size={16} /> <span>Images</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer text-[#e8eaed] hover:text-white px-1">
              <MapIcon size={16} /> <span>Maps</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer text-[#e8eaed] hover:text-white px-1">
              <Play size={16} /> <span>Videos</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer text-[#e8eaed] hover:text-white px-1">
              <Newspaper size={16} /> <span>News</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer text-[#e8eaed] hover:text-white px-1">
              <span>Shopping</span>
            </div>
            <div
              onClick={() => navigate('/create')}
              className="flex items-center gap-2 cursor-pointer text-[#e8eaed] hover:text-white px-1"
            >
              <span>more</span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-[1440px] mx-auto px-5 py-6 ">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,652px)_minmax(0,432px)] gap-2 md:gap-[100px]">
          {/* LEFT: Search Results */}
          <div className="space-y-8 max-w-[652px]  ">
            {error && (
              <div className="bg-red-900/50 border border-red-500 p-4 rounded-lg text-red-200">
                {error}
              </div>
            )}

            {selectedListing ? (
              <div className="space-y-8">
                {/* Main Search Result */}
                <section>
                  {/* Website Info */}
                  {selectedListing.website?.url && (
                    <div className="flex items-start gap-2 mb-1">
                      <div className="w-[26px] h-[26px] mt-[1px] bg-white rounded-full flex items-center justify-center overflow-hidden shrink-0">
                        <Globe size={16} className="text-gray-700" />
                      </div>
                      <div className="text-[14px] leading-[20px]">
                        <div className="text-[#e8eaed]">SEO Discovery</div>
                        <div className="text-[#9aa0a6]">
                          {selectedListing.website.url}
                          {selectedListing.website.hindiLink && (
                            <span className="ml-1">
                              ›{' '}
                              <span className="text-[#8ab4f8] cursor-pointer hover:underline">
                                Click to view in Hindi
                              </span>
                            </span>
                          )}
                        </div>
                      </div>
                      <MoreVertical
                        size={18}
                        className="text-[#9aa0a6] ml-auto cursor-pointer shrink-0"
                      />
                    </div>
                  )}

                  {/* Business Title */}
                  <h2 className="text-[20px] text-[#8ab4f8] hover:underline cursor-pointer leading-[26px] mb-[3px] font-normal">
                    {selectedListing.businessName}
                  </h2>

                  {/* Description */}
                  <p className="text-[14px] text-[#bdc1c6] leading-[22px]">
                    <span className="font-bold text-[#e8eaed]">
                      SEO Discovery
                    </span>{' '}
                    is a leading digital marketing agency in India with 22+
                    years of experience. They specialize in custom strategies
                    that drive real business growth, ...
                  </p>

                  {/* Sitelinks */}
                  {selectedListing.sitelinks?.length > 0 && (
                    <div className="mt-3">
                      {selectedListing.sitelinks
                        .slice(0, 4)
                        .map((item, index) => (
                          <div
                            key={index}
                            className="flex items-start justify-between py-4 border-t border-[#3c4043] first:border-t-0 group cursor-pointer"
                          >
                            <div className="flex-1 pr-4">
                              <h3 className="text-[21px] text-[#8ab4f8] group-hover:underline leading-[24px] mb-[2px] font-normal">
                                {item.title}
                              </h3>
                              <p className="text-[14px] text-[#bdc1c6] leading-[22px]">
                                {item.description}
                              </p>
                            </div>
                            <ChevronRight
                              size={20}
                              className="text-[#9aa0a6] shrink-0 mt-[2px]"
                            />
                          </div>
                        ))}
                      <div className="mt-3">
                        <a
                          href="#"
                          className="text-[14px] text-[#8ab4f8] hover:underline"
                        >
                          More results from{' '}
                          {selectedListing.website?.displayUrl ||
                            'seodiscovery.com'}{' '}
                          »
                        </a>
                      </div>
                    </div>
                  )}
                </section>

                {/* Social Profiles */}
                {selectedListing.socialProfiles?.map((profile, index) => (
                  <section key={index}>
                    <div className="flex items-start gap-2 mb-1">
                      {renderSocialIcon(profile.platform)}
                      <div className="text-[14px] leading-[20px]">
                        <div className="text-[#e8eaed]">
                          {profile.platform.charAt(0).toUpperCase() +
                            profile.platform.slice(1)}{' '}
                          › SEO Discovery Private Limited
                        </div>
                        <div className="text-[#9aa0a6]">
                          {profile.followers}
                        </div>
                      </div>
                      <MoreVertical
                        size={18}
                        className="text-[#9aa0a6] ml-auto cursor-pointer shrink-0"
                      />
                    </div>
                    <h2 className="text-[20px] text-[#8ab4f8] hover:underline cursor-pointer leading-[26px] mb-[3px] font-normal">
                      SEO Discovery Private Limited
                    </h2>
                    <p className="text-[14px] text-[#bdc1c6] leading-[22px]">
                      <span className="font-bold text-[#e8eaed]">
                        SEO Discovery
                      </span>{' '}
                      is a global leader in next-generation digital marketing
                      services, solutions, and consulting. Our digitally-savvy
                      marketing specialists understand ...
                    </p>
                  </section>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-[#9aa0a6]">
                {loading ? 'Searching...' : 'No results found'}
              </div>
            )}
          </div>

          {/* RIGHT: Knowledge Panel */}
          <div className="border-l border-[#3c4043] pl-[32px]">
            <div className="max-w-[432px] w-full  ">
              {selectedListing && (
                <div className="sticky top-[88px]">
                  {/* Images Section */}
                  <div className="grid grid-cols-12 gap-[2px] h-[206px] rounded-t-lg overflow-hidden">
                    <div className="col-span-7 relative group cursor-pointer">
                      <img
                        src={
                          selectedListing.images?.primaryImage?.url ||
                          'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500'
                        }
                        className="w-full h-full object-cover"
                        alt="Office"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                      <div className="absolute bottom-2 left-2 right-2 bg-[#202124]/80 py-1.5 text-center rounded">
                        <span className="text-white text-[13px] font-medium">
                          See photos
                        </span>
                      </div>
                    </div>
                    <div className="col-span-5 grid grid-rows-2 gap-[2px]">
                      <div className="relative overflow-hidden cursor-pointer group">
                        <img
                          src={
                            selectedListing.images?.mapImage?.url ||
                            'https://via.placeholder.com/250x102/303134/9aa0a6?text=Map'
                          }
                          className="w-full h-full object-cover"
                          alt="Map"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                      </div>
                      <div className="relative cursor-pointer group overflow-hidden">
                        <img
                          src={
                            selectedListing.images?.officeImages?.[1]?.url ||
                            'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=250'
                          }
                          className="w-full h-full object-cover"
                          alt="Outside"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                        <div className="absolute bottom-2 left-2 right-2 bg-[#202124]/80 py-1 text-center rounded">
                          <span className="text-white text-[12px] font-medium">
                            Look outside
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Business Info */}
                  <div className="bg-[#202124] rounded-b-lg border border-[#3c4043] border-t-0 p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h2 className="text-[28px] text-[#e8eaed] font-normal leading-[36px]">
                        {selectedListing.displayName ||
                          'Service Discovery Pvt Ltd'}
                      </h2>
                      <MoreVertical
                        size={20}
                        className="text-[#9aa0a6] cursor-pointer shrink-0 ml-2"
                      />
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-2">
                      <span className="text-[16px] text-[#e8eaed] font-normal">
                        {selectedListing.reviews?.rating || '4.3'}
                      </span>
                      <div className="flex gap-[2px]">
                        {renderStars(selectedListing.reviews?.rating || 4.3)}
                      </div>
                      <a
                        href="#"
                        className="text-[14px] text-[#8ab4f8] hover:underline ml-1"
                      >
                        {selectedListing.reviews?.totalReviews || '496'} Google
                        Reviews
                      </a>
                    </div>

                    <p className="text-[14px] text-[#9aa0a6] leading-[20px] mb-5">
                      Marketing Agency in{' '}
                      {selectedListing.location?.address?.city ||
                        'Sahibzada Ajit Singh Nagar'}
                      , {selectedListing.location?.address?.state || 'Punjab'}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      <RoundedButton
                        icon={<Globe size={16} />}
                        label="Website"
                      />
                      <RoundedButton
                        icon={<Navigation size={16} />}
                        label="Directions"
                      />
                      <RoundedButton
                        icon={<Star size={16} />}
                        label="Reviews"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <RoundedButton
                        icon={<Bookmark size={16} />}
                        label="Save"
                      />
                      <RoundedButton
                        icon={<Share2 size={16} />}
                        label="Share"
                      />
                      <RoundedButton icon={<Phone size={16} />} label="Call" />
                    </div>

                    {/* Contact Info */}
                    <div className="mt-6 space-y-4 text-[14px] border-t border-[#3c4043] pt-5">
                      <div className="leading-[20px]">
                        <span className="text-[#e8eaed] font-bold">
                          Address:{' '}
                        </span>
                        <span className="text-[#e8eaed]">
                          {selectedListing.location?.address?.fullAddress ||
                            'C 210 A, Phase 8B, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 140307'}
                        </span>
                      </div>
                      {selectedListing.contact?.phone && (
                        <div className="leading-[20px]">
                          <span className="text-[#e8eaed] font-bold">
                            Phone Number:{' '}
                          </span>
                          <a
                            href={`tel:${selectedListing.contact.phone}`}
                            className="text-[#8ab4f8] hover:underline"
                          >
                            {selectedListing.contact.phone || '074287 99334'}
                          </a>
                        </div>
                      )}
                      <div className="flex items-center gap-1 group cursor-pointer">
                        <span className="text-[#e8eaed] font-bold">
                          Opening Hours:{' '}
                        </span>
                        <span className="text-[#5bb974]">
                          {selectedListing.openingHours?.isOpen24Hours
                            ? 'Open 24 hours a day'
                            : 'Open 24 hours a day'}
                        </span>
                        <ChevronRight
                          size={16}
                          className="text-[#9aa0a6] group-hover:translate-x-0.5 transition-transform"
                        />
                      </div>
                    </div>

                    {/* Suggest Changes */}
                    <div className="mt-5 pt-5 border-t border-[#3c4043]">
                      <a
                        href="#"
                        className="text-[13px] text-[#8ab4f8] hover:underline"
                      >
                        Suggest a change Is this your business?
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DynamicGoogleSearch;

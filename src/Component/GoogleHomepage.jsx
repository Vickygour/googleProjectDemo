import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Ye import add karo
import { Search, Mic, Camera, Plus, Grid, FlaskConical } from 'lucide-react';

const GoogleSearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate(); // Navigation hook

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      // Enter press par /search page par navigate karo with query param
      navigate(`/search`);
    }
  };

  const shortcuts = [
    {
      name: 'Gmail',
      icon: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg',
    },
    {
      name: 'ChatGPT',
      icon: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',
    },
    {
      name: 'Gemini',
      icon: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#202124] selection:bg-blue-100">
      {/* Top Header */}
      <header className="flex justify-end items-center p-[12px_16px] space-x-3 text-[13px]">
        <a href="#" className="hover:underline cursor-pointer px-2">
          Gmail
        </a>
        <a href="#" className="hover:underline cursor-pointer px-2">
          Images
        </a>
        <div className="flex items-center space-x-1 ml-2">
          <button
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title="Google Labs"
          >
            <FlaskConical
              size={20}
              strokeWidth={1.5}
              className="text-[#5f6368]"
            />
          </button>
          <button
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title="Google apps"
          >
            <Grid size={20} strokeWidth={1.5} className="text-[#5f6368]" />
          </button>
        </div>
        <button className="ml-2 border-[4px] border-transparent hover:bg-gray-100 rounded-full p-0.5 transition-all">
          <div className="w-8 h-8 rounded-full overflow-hidden">
            <img
              src="https://lh3.googleusercontent.com/ogw/AF2bZyhV..."
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </button>
      </header>

      {/* Main Container */}
      <main className="flex-grow flex flex-col items-center pt-[110px] px-4">
        {/* Google Logo with Proper Spacing */}
        <div className="mb-[28px] select-none">
          <img
            src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png"
            alt="Google"
            className="h-[92px] w-auto"
          />
        </div>
        {/* Search Section */}
        <div className="w-full max-w-[584px]">
          <div className="flex items-center px-[14px] h-[46px] rounded-full border border-[#dfe1e5] hover:shadow-[0_1px_6px_rgba(32,33,36,0.28)] hover:border-transparent focus-within:shadow-[0_1px_6px_rgba(32,33,36,0.28)] focus-within:border-transparent transition-all">
            <Search className="text-[#9aa0a6] mr-3" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown} // Ye event handler add kiya
              placeholder="Search Google or type a URL"
              className="flex-grow outline-none text-[16px] text-gray-800 placeholder-[#80868b]"
            />
            <div className="flex items-center space-x-[18px] ml-3">
              <Mic className="text-[#4285F4] cursor-pointer" size={22} />
              <Camera className="text-[#4285F4] cursor-pointer" size={22} />
              <button className="flex items-center space-x-1.5 bg-[#f8f9fa] border border-[#dadce0] px-3 py-1.5 rounded-full hover:bg-[#f1f3f4] transition-colors">
                <span className="text-[#4285F4] text-lg leading-none">✨</span>
                <span className="text-[13px] font-medium text-[#3c4043]">
                  AI Mode
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Shortcuts Section */}
        <div className="mt-12 grid grid-cols-3 sm:grid-cols-5 gap-y-8 gap-x-2 w-full max-w-[560px]">
          {shortcuts.map((site, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center group cursor-pointer w-[112px]"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#f1f3f4] group-hover:bg-[#e8eaed] transition-colors relative">
                <img
                  src={site.icon}
                  alt={site.name}
                  className="w-6 h-6 object-contain"
                />
              </div>
              <span className="mt-2 text-[12px] text-[#3c4043] w-full text-center truncate px-2">
                {site.name}
              </span>
            </div>
          ))}

          <div className="flex flex-col items-center group cursor-pointer w-[112px]">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#f1f3f4] group-hover:bg-[#e8eaed] transition-colors">
              <Plus className="text-[#5f6368]" size={20} />
            </div>
            <span className="mt-2 text-[12px] text-[#3c4043]">
              Add shortcut
            </span>
          </div>
        </div>
      </main>

      {/* Footer Element */}
      <footer className="p-4 flex justify-end">
        <button className="flex items-center space-x-2 bg-[#e3eefc] hover:bg-[#d3e3fd] text-[#041e49] px-[16px] py-[10px] rounded-[12px] transition-colors shadow-sm">
          <span className="text-sm">✎</span>
          <span className="text-[13px] font-medium">Customize Chrome</span>
        </button>
      </footer>
    </div>
  );
};

export default GoogleSearchPage;

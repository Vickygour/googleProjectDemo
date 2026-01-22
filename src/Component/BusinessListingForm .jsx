import React, { useState } from 'react';

const BusinessListingForm = () => {
  const [formData, setFormData] = useState({
    businessName: '',
    displayName: '',
    businessType: '',
    metaDescription: '',
    website: { url: '', displayUrl: '', hindiLink: '' },
    socialProfiles: [
      { platform: 'linkedin', username: '', followers: '', profileUrl: '' },
    ],
    sitelinks: [
      { title: '', description: '', url: '', order: 1 },
      { title: '', description: '', url: '', order: 2 },
      { title: '', description: '', url: '', order: 3 },
    ],
    location: {
      address: {
        street: '',
        area: '',
        city: '',
        state: '',
        pincode: '',
        fullAddress: '',
      },
    },
    contact: { phone: '', email: '', alternatePhone: '' },
    openingHours: { isOpen24Hours: false, displayText: '', schedule: [] },
    reviews: { rating: 4.0, totalReviews: 0, source: 'Google Reviews' },
    images: {
      primaryImage: { url: '', alt: '' },
      officeImages: [{ url: '', alt: '', category: 'interior' }],
      mapImage: { url: '', staticMapUrl: '' },
    },
    searchKeywords: [],
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const API_BASE = 'http://localhost:5000/api';

  // Update nested fields
  const updateNestedField = (path, value) => {
    const keys = path.split('.');
    setFormData((prev) => {
      const newData = JSON.parse(JSON.stringify(prev));
      let current = newData;
      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] };
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      return newData;
    });
  };

  // Update array fields
  const updateArrayField = (arrayName, index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [arrayName]: prev[arrayName].map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    }));
  };

  // Add/Remove array items
  const addArrayItem = (arrayName, defaultItem) => {
    setFormData((prev) => ({
      ...prev,
      [arrayName]: [...prev[arrayName], defaultItem],
    }));
  };

  const removeArrayItem = (arrayName, index) => {
    setFormData((prev) => ({
      ...prev,
      [arrayName]: prev[arrayName].filter((_, i) => i !== index),
    }));
  };

  // Generate full address
  const generateFullAddress = () => {
    const addr = formData.location.address;
    const full = [addr.street, addr.area, addr.city, addr.state, addr.pincode]
      .filter(Boolean)
      .join(', ');
    updateNestedField('location.address.fullAddress', full);
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const res = await fetch(`${API_BASE}/listings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setMessage('✅ Business listing created successfully!');
        // Reset form or clear message after 3s
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(`❌ Error: ${data.message}`);
      }
    } catch (err) {
      setMessage('❌ Failed to create listing. Check backend server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8">
        <h1 className="text-4xl font-bold text-white mb-8 text-center">
          ➕ Create Business Listing
        </h1>

        {message && (
          <div
            className={`p-4 rounded-xl mb-8 text-center font-medium ${
              message.includes('✅')
                ? 'bg-green-500/20 border border-green-500/50 text-green-100'
                : 'bg-red-500/20 border border-red-500/50 text-red-100'
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Business Name *
              </label>
              <input
                type="text"
                value={formData.businessName}
                onChange={(e) =>
                  setFormData({ ...formData, businessName: e.target.value })
                }
                className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder="SEO Discovery Private Limited"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Display Name *
              </label>
              <input
                type="text"
                value={formData.displayName}
                onChange={(e) =>
                  setFormData({ ...formData, displayName: e.target.value })
                }
                className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Service Discovery Pvt Ltd"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Business Type *
              </label>
              <input
                type="text"
                value={formData.businessType}
                onChange={(e) =>
                  setFormData({ ...formData, businessType: e.target.value })
                }
                className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Marketing Agency"
                required
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Meta Description (Max 160 chars)
            </label>
            <textarea
              value={formData.metaDescription}
              onChange={(e) =>
                setFormData({ ...formData, metaDescription: e.target.value })
              }
              className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-vertical"
              rows="3"
              maxLength="160"
              placeholder="Brief description for search results..."
            />
            <p className="text-xs text-gray-400 mt-1">
              {formData.metaDescription.length}/160
            </p>
          </div>

          {/* Website */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Website URL
              </label>
              <input
                type="url"
                value={formData.website.url}
                onChange={(e) =>
                  updateNestedField('website.url', e.target.value)
                }
                className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://www.example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Display URL
              </label>
              <input
                type="text"
                value={formData.website.displayUrl}
                onChange={(e) =>
                  updateNestedField('website.displayUrl', e.target.value)
                }
                className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="www.example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Hindi Link
              </label>
              <input
                type="url"
                value={formData.website.hindiLink}
                onChange={(e) =>
                  updateNestedField('website.hindiLink', e.target.value)
                }
                className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://www.example.com/hi"
              />
            </div>
          </div>

          {/* Contact & Location */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact */}
            <div>
              <h3 className="text-xl font-bold text-white mb-6">
                📞 Contact Info
              </h3>
              <div className="space-y-4">
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  value={formData.contact.phone}
                  onChange={(e) =>
                    updateNestedField('contact.phone', e.target.value)
                  }
                  className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.contact.email}
                  onChange={(e) =>
                    updateNestedField('contact.email', e.target.value)
                  }
                  className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <h3 className="text-xl font-bold text-white mb-6">📍 Location</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Street Address"
                  value={formData.location.address.street}
                  onChange={(e) =>
                    updateNestedField('location.address.street', e.target.value)
                  }
                  className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="City *"
                    value={formData.location.address.city}
                    onChange={(e) =>
                      updateNestedField('location.address.city', e.target.value)
                    }
                    className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Pincode"
                    value={formData.location.address.pincode}
                    onChange={(e) =>
                      updateNestedField(
                        'location.address.pincode',
                        e.target.value,
                      )
                    }
                    className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400"
                  />
                </div>
                <button
                  type="button"
                  onClick={generateFullAddress}
                  className="w-full p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all"
                >
                  Generate Full Address
                </button>
                <textarea
                  value={formData.location.address.fullAddress}
                  readOnly
                  className="w-full p-4 bg-white/5 border border-white/20 rounded-xl text-white resize-none"
                  rows="2"
                  placeholder="Full address will appear here..."
                />
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-white/5 rounded-2xl border border-white/10">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Rating (0-5)
              </label>
              <input
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={formData.reviews.rating}
                onChange={(e) =>
                  updateNestedField(
                    'reviews.rating',
                    parseFloat(e.target.value),
                  )
                }
                className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Total Reviews
              </label>
              <input
                type="number"
                value={formData.reviews.totalReviews}
                onChange={(e) =>
                  updateNestedField(
                    'reviews.totalReviews',
                    parseInt(e.target.value),
                  )
                }
                className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Review Source
              </label>
              <input
                type="text"
                value={formData.reviews.source}
                onChange={(e) =>
                  updateNestedField('reviews.source', e.target.value)
                }
                className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="Google Reviews"
              />
            </div>
          </div>

          {/* Sitelinks */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">
                🔗 Quick Links (Sitelinks)
              </h3>
              <button
                type="button"
                onClick={() =>
                  addArrayItem('sitelinks', {
                    title: '',
                    description: '',
                    url: '',
                    order: formData.sitelinks.length + 1,
                  })
                }
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl text-sm font-medium transition-all"
              >
                + Add Link
              </button>
            </div>
            {formData.sitelinks.map((link, index) => (
              <div
                key={index}
                className="border border-white/20 rounded-xl p-6 mb-4 bg-white/5"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <input
                    placeholder="Title"
                    value={link.title}
                    onChange={(e) =>
                      updateArrayField(
                        'sitelinks',
                        index,
                        'title',
                        e.target.value,
                      )
                    }
                    className="p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400"
                  />
                  <input
                    placeholder="URL"
                    value={link.url}
                    onChange={(e) =>
                      updateArrayField(
                        'sitelinks',
                        index,
                        'url',
                        e.target.value,
                      )
                    }
                    className="p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400"
                  />
                </div>
                <textarea
                  placeholder="Description"
                  value={link.description}
                  onChange={(e) =>
                    updateArrayField(
                      'sitelinks',
                      index,
                      'description',
                      e.target.value,
                    )
                  }
                  className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 resize-vertical"
                  rows="2"
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem('sitelinks', index)}
                  className="mt-4 text-red-400 hover:text-red-300 text-sm font-medium"
                >
                  ❌ Remove Link
                </button>
              </div>
            ))}
          </div>

          {/* Images */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">🖼️ Images</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Primary Image URL
                </label>
                <input
                  type="url"
                  value={formData.images.primaryImage.url}
                  onChange={(e) =>
                    updateNestedField('images.primaryImage.url', e.target.value)
                  }
                  className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400"
                  placeholder="https://images.unsplash.com/photo-..."
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Map Image URL
                </label>
                <input
                  type="url"
                  value={formData.images.mapImage.url}
                  onChange={(e) =>
                    updateNestedField('images.mapImage.url', e.target.value)
                  }
                  className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400"
                  placeholder="https://maps.googleapis.com/..."
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full p-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-xl font-bold rounded-3xl shadow-2xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '🚀 Creating...' : '✅ Create Business Listing'}
          </button>
        </form>

        {/* Preview JSON */}
        <details className="mt-12 p-6 bg-white/5 border border-white/20 rounded-2xl">
          <summary className="cursor-pointer font-bold text-white text-lg mb-4">
            📋 Preview JSON Data
          </summary>
          <pre className="bg-black/50 p-6 rounded-xl text-xs overflow-auto max-h-96 font-mono text-gray-200">
            {JSON.stringify(formData, null, 2)}
          </pre>
        </details>
      </div>
    </div>
  );
};

export default BusinessListingForm;

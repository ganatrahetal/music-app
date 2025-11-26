import React, { useState } from 'react';
import { Flag, AlertTriangle, Music, User, FileText, Send, CheckCircle } from 'lucide-react';

export function ReportContentPage() {
  const [reportType, setReportType] = useState<'song' | 'artist' | 'playlist' | 'user'>('song');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const reportCategories = [
    { id: 'copyright', label: 'Copyright Infringement', icon: FileText },
    { id: 'inappropriate', label: 'Inappropriate Content', icon: AlertTriangle },
    { id: 'spam', label: 'Spam or Misleading', icon: Flag },
    { id: 'quality', label: 'Quality Issues', icon: Music },
    { id: 'other', label: 'Other', icon: AlertTriangle },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setDescription('');
    }, 3000);
  };

  return (
    <div className="relative z-10 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Flag className="w-8 h-8 text-red-500" />
          <h1 className="text-4xl">Report Content</h1>
        </div>
        <p className="text-gray-400">Help us maintain a safe and quality music platform</p>
      </div>

      {/* Success Message */}
      {submitted && (
        <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-2xl flex items-center gap-3">
          <CheckCircle className="w-6 h-6 text-green-500" />
          <div>
            <h3 className="text-green-400">Report Submitted Successfully</h3>
            <p className="text-sm text-gray-300">Thank you for helping us improve Asteroid. We'll review your report shortly.</p>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Report Form */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
          <h2 className="text-2xl mb-6">Submit a Report</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Report Type */}
            <div>
              <label className="block text-sm mb-3">What are you reporting?</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'song', label: 'Song', icon: Music },
                  { id: 'artist', label: 'Artist', icon: User },
                  { id: 'playlist', label: 'Playlist', icon: FileText },
                  { id: 'user', label: 'User', icon: User },
                ].map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setReportType(type.id as any)}
                    className={`flex items-center gap-2 p-3 rounded-xl transition-all ${
                      reportType === type.id
                        ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/50 text-white'
                        : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <type.icon className="w-4 h-4" />
                    <span>{type.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Content Name/URL */}
            <div>
              <label className="block text-sm mb-2">Content Name or URL</label>
              <input
                type="text"
                placeholder={`Enter ${reportType} name or URL`}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-all"
              />
            </div>

            {/* Report Category */}
            <div>
              <label className="block text-sm mb-3">Reason for Report</label>
              <div className="space-y-2">
                {reportCategories.map((category) => (
                  <label
                    key={category.id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 cursor-pointer transition-all"
                  >
                    <input
                      type="radio"
                      name="category"
                      value={category.id}
                      className="w-4 h-4 accent-purple-600"
                    />
                    <category.icon className="w-4 h-4 text-gray-400" />
                    <span>{category.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm mb-2">Additional Details</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Please provide more information about the issue..."
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-all resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl hover:from-purple-500 hover:to-pink-500 transition-all"
            >
              <Send className="w-5 h-5" />
              <span>Submit Report</span>
            </button>
          </form>
        </div>

        {/* Guidelines */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 border border-purple-500/20 rounded-3xl p-8">
            <h3 className="text-xl mb-4">Reporting Guidelines</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex gap-3">
                <span className="text-purple-400 flex-shrink-0">•</span>
                <span>Be specific and provide detailed information about the issue</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple-400 flex-shrink-0">•</span>
                <span>Include the exact name or URL of the content you're reporting</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple-400 flex-shrink-0">•</span>
                <span>Only report content that violates our community guidelines</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple-400 flex-shrink-0">•</span>
                <span>False reports may result in account restrictions</span>
              </li>
            </ul>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-xl mb-4">What Happens Next?</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-purple-600/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">1</span>
                </div>
                <div>
                  <h4 className="mb-1">Review</h4>
                  <p className="text-sm text-gray-400">Our team will review your report within 24-48 hours</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-purple-600/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">2</span>
                </div>
                <div>
                  <h4 className="mb-1">Investigation</h4>
                  <p className="text-sm text-gray-400">We'll investigate the reported content thoroughly</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-purple-600/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">3</span>
                </div>
                <div>
                  <h4 className="mb-1">Action</h4>
                  <p className="text-sm text-gray-400">Appropriate action will be taken if violations are found</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { FileText, Shield, Lock, AlertCircle, Download, ExternalLink } from 'lucide-react';

export function TermsPoliciesPage() {
  const [activeTab, setActiveTab] = useState<'terms' | 'privacy' | 'community' | 'copyright'>('terms');

  const tabs = [
    { id: 'terms', label: 'Terms of Service', icon: FileText },
    { id: 'privacy', label: 'Privacy Policy', icon: Lock },
    { id: 'community', label: 'Community Guidelines', icon: Shield },
    { id: 'copyright', label: 'Copyright Policy', icon: AlertCircle },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'terms':
        return (
          <div className="space-y-6">
            <section>
              <h2 className="text-2xl mb-4">Terms of Service</h2>
              <p className="text-gray-300 mb-4">Last updated: November 24, 2024</p>
              <p className="text-gray-300 leading-relaxed mb-6">
                Welcome to Asteroid! These Terms of Service govern your use of our music streaming platform. By accessing or using Asteroid, you agree to be bound by these terms.
              </p>
            </section>

            <section>
              <h3 className="text-xl mb-3">1. Acceptance of Terms</h3>
              <p className="text-gray-300 leading-relaxed">
                By creating an account or using Asteroid's services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our platform.
              </p>
            </section>

            <section>
              <h3 className="text-xl mb-3">2. Service Description</h3>
              <p className="text-gray-300 leading-relaxed">
                Asteroid is a 100% free music streaming platform with no advertisements. We provide access to a wide variety of music content, playlists, and artist profiles. Our service is completely free and will remain ad-free.
              </p>
            </section>

            <section>
              <h3 className="text-xl mb-3">3. User Accounts</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>You must be at least 13 years old to create an account</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>You are responsible for maintaining the security of your account</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>You must provide accurate and complete information</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>One account per person; account sharing is not permitted</span>
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl mb-3">4. Acceptable Use</h3>
              <p className="text-gray-300 leading-relaxed mb-3">
                You agree not to:
              </p>
              <ul className="space-y-2 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Upload or share copyrighted content without permission</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Use automated systems to access the service</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Attempt to circumvent any security features</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Engage in any activity that disrupts the service</span>
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl mb-3">5. Content Rights</h3>
              <p className="text-gray-300 leading-relaxed">
                All music and content on Asteroid is either licensed or uploaded by users with proper rights. We respect intellectual property rights and expect our users to do the same. If you believe your rights have been violated, please use our Report Content feature.
              </p>
            </section>

            <section>
              <h3 className="text-xl mb-3">6. Service Modifications</h3>
              <p className="text-gray-300 leading-relaxed">
                We reserve the right to modify, suspend, or discontinue any aspect of the service at any time. We will provide notice of significant changes when possible.
              </p>
            </section>
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-6">
            <section>
              <h2 className="text-2xl mb-4">Privacy Policy</h2>
              <p className="text-gray-300 mb-4">Last updated: November 24, 2024</p>
              <p className="text-gray-300 leading-relaxed mb-6">
                At Asteroid, we take your privacy seriously. This policy describes how we collect, use, and protect your personal information.
              </p>
            </section>

            <section>
              <h3 className="text-xl mb-3">Information We Collect</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Account information (email, username, password)</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Listening history and preferences</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Device information and IP addresses</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Playlist and favorite song data</span>
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl mb-3">How We Use Your Information</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>To provide and improve our services</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>To personalize your music experience</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>To communicate with you about service updates</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>To ensure platform security and prevent fraud</span>
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl mb-3">Data Protection</h3>
              <p className="text-gray-300 leading-relaxed">
                We implement industry-standard security measures to protect your data. Your information is encrypted in transit and at rest. We never sell your personal data to third parties.
              </p>
            </section>

            <section>
              <h3 className="text-xl mb-3">Your Rights</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Access your personal data at any time</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Request correction of inaccurate data</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Request deletion of your account and data</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Opt-out of marketing communications</span>
                </li>
              </ul>
            </section>
          </div>
        );

      case 'community':
        return (
          <div className="space-y-6">
            <section>
              <h2 className="text-2xl mb-4">Community Guidelines</h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                Asteroid is built on respect and creativity. These guidelines help maintain a positive environment for all users.
              </p>
            </section>

            <section>
              <h3 className="text-xl mb-3">Be Respectful</h3>
              <p className="text-gray-300 leading-relaxed">
                Treat all users with respect. Harassment, hate speech, bullying, or discriminatory behavior will not be tolerated.
              </p>
            </section>

            <section>
              <h3 className="text-xl mb-3">Share Responsibly</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Only upload content you have rights to share</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Provide accurate information about songs and artists</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Use appropriate titles and descriptions</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Avoid spam and misleading content</span>
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl mb-3">Prohibited Content</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Content promoting violence or illegal activities</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Sexually explicit or adult content</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Copyright-infringing material</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Malware or harmful software</span>
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl mb-3">Reporting Violations</h3>
              <p className="text-gray-300 leading-relaxed">
                If you encounter content or behavior that violates these guidelines, please use our Report Content feature. All reports are reviewed promptly by our moderation team.
              </p>
            </section>
          </div>
        );

      case 'copyright':
        return (
          <div className="space-y-6">
            <section>
              <h2 className="text-2xl mb-4">Copyright Policy</h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                Asteroid respects the intellectual property rights of artists, creators, and rights holders. This policy outlines our approach to copyright matters.
              </p>
            </section>

            <section>
              <h3 className="text-xl mb-3">DMCA Compliance</h3>
              <p className="text-gray-300 leading-relaxed">
                We comply with the Digital Millennium Copyright Act (DMCA) and similar international copyright laws. We respond promptly to valid copyright infringement notices.
              </p>
            </section>

            <section>
              <h3 className="text-xl mb-3">Reporting Copyright Infringement</h3>
              <p className="text-gray-300 leading-relaxed mb-3">
                To file a copyright complaint, please provide:
              </p>
              <ul className="space-y-2 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Your contact information</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Description of the copyrighted work</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Location of the infringing content on Asteroid</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Statement of good faith belief</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 flex-shrink-0">•</span>
                  <span>Electronic or physical signature</span>
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl mb-3">Counter-Notification</h3>
              <p className="text-gray-300 leading-relaxed">
                If you believe your content was removed in error, you may submit a counter-notification following DMCA procedures.
              </p>
            </section>

            <section>
              <h3 className="text-xl mb-3">Repeat Infringer Policy</h3>
              <p className="text-gray-300 leading-relaxed">
                Accounts with repeated copyright violations will be terminated. We maintain a three-strike policy for copyright infringement.
              </p>
            </section>

            <section>
              <h3 className="text-xl mb-3">Contact Information</h3>
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <p className="text-gray-300">Copyright Agent</p>
                <p className="text-gray-300">Asteroid Music Platform</p>
                <p className="text-gray-300">Email: copyright@asteroid.music</p>
              </div>
            </section>
          </div>
        );
    }
  };

  return (
    <div className="relative z-10 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <FileText className="w-8 h-8 text-purple-500" />
          <h1 className="text-4xl">Terms & Policies</h1>
        </div>
        <p className="text-gray-400">Important information about using Asteroid</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8">
          {renderContent()}
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 border border-purple-500/20 rounded-3xl p-6">
            <h3 className="text-lg mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all">
                <Download className="w-4 h-4" />
                <span className="text-sm">Download PDF</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all">
                <ExternalLink className="w-4 h-4" />
                <span className="text-sm">Print Version</span>
              </button>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <h3 className="text-lg mb-3">Need Help?</h3>
            <p className="text-sm text-gray-400 mb-4">
              If you have questions about our terms and policies, please contact our support team.
            </p>
            <button className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl transition-all">
              Contact Support
            </button>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <h3 className="text-lg mb-3">Version History</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-300">v2.1 - Nov 24, 2024</p>
                <p className="text-gray-500 text-xs">Updated privacy policy</p>
              </div>
              <div>
                <p className="text-gray-300">v2.0 - Oct 15, 2024</p>
                <p className="text-gray-500 text-xs">Major policy update</p>
              </div>
              <div>
                <p className="text-gray-300">v1.0 - Jan 1, 2024</p>
                <p className="text-gray-500 text-xs">Initial release</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

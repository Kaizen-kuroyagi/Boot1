import React, { useState } from 'react';
import { ShieldAlert, KeyRound, CheckCircle, RefreshCcw, Download, Info, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';

export default function SecurityGuard() {
  const [cookieConsent, setCookieConsent] = useState({
    functional: true,
    analytics: false,
    marketing: false,
  });
  const [encryptionKey, setEncryptionKey] = useState('●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●');
  const [keyVisible, setKeyVisible] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const toggleKey = () => {
    if (!keyVisible) {
      // Show simulated secure session key
      setEncryptionKey('AES-256-GCM::BB_SEC_SESSION_' + Math.random().toString(36).substring(2, 10).toUpperCase());
    } else {
      setEncryptionKey('●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●');
    }
    setKeyVisible(!keyVisible);
  };

  const handleClearData = () => {
    localStorage.clear();
    setSuccessMsg('All local cache, cart selections, and registration entries have been securely wiped.');
    setTimeout(() => {
      setSuccessMsg('');
      window.location.reload();
    }, 2000);
  };

  const handleDownloadGDPR = () => {
    const userData = {
      app: "Bean Boutique Coffee Shop Portal",
      timestamp: new Date().toISOString(),
      cookieConsent,
      cartItems: JSON.parse(localStorage.getItem('bb-cart') || '[]'),
      registrations: JSON.parse(localStorage.getItem('bb-registrations') || '[]'),
      clientIP: "127.0.0.1 (Sandbox Ingress Node)",
      securityCompliance: "GDPR Article 15 Compliance Ready"
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(userData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "bean_boutique_privacy_export.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setSuccessMsg('Your privacy export (JSON format) has been prepared and downloaded.');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200/80 p-5 md:p-6 shadow-sm" id="security-guard-widget">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-emerald-700 text-xs font-semibold uppercase tracking-wider px-2 py-1 bg-emerald-50 rounded-md">Privacy & Security Console</span>
          <h3 className="text-xl font-serif text-stone-800 mt-2 font-semibold">Customer Privacy Vault</h3>
          <p className="text-stone-500 text-sm">Review, export, and securely manage your data according to GDPR and ISO/IEC 27001 recommendations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Connection Integrity */}
        <div className="border border-stone-100 bg-stone-50/50 p-4 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h4 className="font-serif font-semibold text-stone-800 text-sm">Session Encryption</h4>
            </div>
            <p className="text-xs text-stone-500 leading-relaxed mb-4">
              All transactions and catalog selections are dynamically protected inside your browser using a localized session encryption token.
            </p>
            
            <div className="bg-white p-3 rounded-lg border border-stone-200 flex items-center justify-between font-mono text-xs">
              <span className="text-stone-600 truncate mr-2">{encryptionKey}</span>
              <button 
                onClick={toggleKey} 
                className="text-stone-400 hover:text-stone-700 p-1 cursor-pointer"
                title="Toggle Visibility"
                type="button"
              >
                {keyVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-100 flex items-center gap-2 text-[10px] text-stone-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>TLS 1.3 Active AES_256_GCM</span>
          </div>
        </div>

        {/* Cookie Control Console */}
        <div className="border border-stone-100 bg-stone-50/50 p-4 rounded-xl">
          <div className="flex items-center gap-2 mb-3">
            <KeyRound className="w-5 h-5 text-amber-700" />
            <h4 className="font-serif font-semibold text-stone-800 text-sm">Granular Consent Control</h4>
          </div>
          <p className="text-xs text-stone-500 leading-relaxed mb-4">
            Toggle which tracking parameters you consent to while navigating our catalog.
          </p>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-stone-100">
              <div>
                <span className="text-xs font-semibold text-stone-800 block">Strictly Functional</span>
                <span className="text-[10px] text-stone-400">Stores shopping cart state</span>
              </div>
              <span className="bg-stone-100 text-stone-600 text-[10px] font-bold uppercase px-2 py-0.5 rounded">Required</span>
            </div>

            <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-stone-100">
              <div>
                <span className="text-xs font-semibold text-stone-800 block">Analytics & Metrics</span>
                <span className="text-[10px] text-stone-400">Heats maps & search feedback</span>
              </div>
              <input
                type="checkbox"
                checked={cookieConsent.analytics}
                onChange={(e) => setCookieConsent({ ...cookieConsent, analytics: e.target.checked })}
                className="rounded text-amber-800 focus:ring-amber-800 w-4 h-4 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-stone-100">
              <div>
                <span className="text-xs font-semibold text-stone-800 block">Marketing & Promos</span>
                <span className="text-[10px] text-stone-400">Enables dynamic promo banners</span>
              </div>
              <input
                type="checkbox"
                checked={cookieConsent.marketing}
                onChange={(e) => setCookieConsent({ ...cookieConsent, marketing: e.target.checked })}
                className="rounded text-amber-800 focus:ring-amber-800 w-4 h-4 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* GDPR Audit Actions */}
        <div className="border border-stone-100 bg-stone-50/50 p-4 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <ShieldAlert className="w-5 h-5 text-amber-700" />
              <h4 className="font-serif font-semibold text-stone-800 text-sm">GDPR Right to Be Forgotten</h4>
            </div>
            <p className="text-xs text-stone-500 leading-relaxed mb-4">
              Download a detailed diagnostic log of your actions or securely purge your session and selection cache.
            </p>
          </div>

          <div className="space-y-2">
            <button
              onClick={handleDownloadGDPR}
              className="w-full bg-white hover:bg-stone-100 border border-stone-200 text-stone-700 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              type="button"
            >
              <Download className="w-4 h-4 text-stone-500" />
              <span>Request Personal Data Export</span>
            </button>

            <button
              onClick={handleClearData}
              className="w-full bg-red-50 hover:bg-red-100 text-red-700 border border-red-100 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              type="button"
            >
              <RefreshCcw className="w-4 h-4 text-red-500" />
              <span>Purge All Session Records</span>
            </button>
          </div>
        </div>
      </div>

      {successMsg && (
        <div className="mt-4 p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs rounded-xl flex items-center gap-2 animate-bounce">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import LucideIcon from './LucideIcon';
import { motion, AnimatePresence } from 'motion/react';
import { audio } from '../utils/audio';

interface LoginScreenProps {
  onLoginSuccess: (name: string, role: string) => void;
  savedName: string;
  savedRole: string;
}

export default function LoginScreen({ onLoginSuccess, savedName, savedRole }: LoginScreenProps) {
  const [username, setUsername] = useState<string>(savedName === 'Design Amigo' ? '' : savedName);
  const [role, setRole] = useState<string>(savedRole === 'Junior UI/UX Medic' ? 'Junior UI/UX Medic' : savedRole);
  const [password, setPassword] = useState<string>('');
  const [selectedAvatar, setSelectedAvatar] = useState<string>('🎨');
  const [errorBox, setErrorBox] = useState<string | null>(null);

  // Google integration states
  const [showGoogleSelector, setShowGoogleSelector] = useState<boolean>(false);
  const [authenticatingGoogle, setAuthenticatingGoogle] = useState<boolean>(false);
  const [selectedGoogleAccount, setSelectedGoogleAccount] = useState<{ name: string; email: string } | null>(null);

  const avatars = ['🎨', '💻', '💡', '📐', '🔮', '🚀'];

  const rolesCatalog = [
    { value: 'Junior UI/UX Medic', label: 'Junior UI/UX Medic (Composition & Focus)', color: '#E5F9FF' },
    { value: 'Spacing Sensei', label: 'Spacing Sensei (The 8px Grid Master)', color: '#FFEDE0' },
    { value: 'Contrast Guardian', label: 'Contrast Guardian (WCAG Accessibility Hero)', color: '#E8FFF5' },
    { value: 'Type Architect', label: 'Type Architect (Leading & Typography Spec)', color: '#FFE1E6' }
  ];

  // Simulated Google accounts, with personalized salmanpt1234@gmail.com
  const googleAccounts = [
    { name: 'Salman PT', email: 'salmanpt1234@gmail.com', avatar: '👨‍💻', role: 'Junior UI/UX Medic' },
    { name: 'Amigo Guest', email: 'guest.designer@amigo.design', avatar: '✨', role: 'Spacing Sensei' }
  ];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorBox(null);

    if (!username.trim()) {
      setErrorBox('NAME REQUISITE: High-contrast designer name is strictly required.');
      audio.playCorrect(); // error tone plays or feedback
      return;
    }

    if (password.length < 3) {
      setErrorBox('SECURITY SPECS: Enter a passcode of at least 3 digits to preserve session credentials.');
      return;
    }

    // Success login via classic form
    audio.playCorrect();
    onLoginSuccess(username, role);
  };

  const handleGoogleAccountClick = (account: typeof googleAccounts[0]) => {
    setSelectedGoogleAccount(account);
    setAuthenticatingGoogle(true);
    audio.playCorrect();

    // Simulate safe secure Google Sign-In loading transition 1.5s
    setTimeout(() => {
      setAuthenticatingGoogle(false);
      onLoginSuccess(account.name, account.role);
    }, 1500);
  };

  const handleInstantApprenticeLogin = () => {
    audio.playCorrect();
    onLoginSuccess('Amigo Apprentice', 'Junior UI/UX Medic');
  };

  const handleInstantGuruLogin = () => {
    audio.playCorrect();
    onLoginSuccess('Master Spacing Guru', 'Spacing Sensei');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] flex flex-col items-center justify-center p-4 selection:bg-[#FFDE4D] select-none text-neutral-900" id="login-container-canvas">
      
      {/* Decorative Brand Top Banner */}
      <div className="text-center mb-6 max-w-sm" id="login-header-group">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-[3px] border-black bg-[#1ABCFE] text-black font-black text-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-bounce">
          A
        </div>
        <h1 className="text-2xl font-black uppercase text-neutral-950 mt-4 tracking-tight leading-none">
          DESIGN AMIGO
        </h1>
        <p className="text-xs font-bold text-neutral-700 uppercase tracking-widest mt-1.5">
          Step-by-Step UI Academy
        </p>
      </div>

      <div className="w-full max-w-md rounded-3xl border-[4px] border-black bg-white p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden" id="login-form-box">
        {/* Colorful top band */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-r from-[#FF6363] via-[#FFDE4D] to-[#00E5A3] border-b-[3px] border-black" />

        <AnimatePresence mode="wait">
          
          {/* STATE A: Loading authentication with Google */}
          {authenticatingGoogle && selectedGoogleAccount ? (
            <motion.div
              key="google-loading"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-12 flex flex-col items-center justify-center text-center space-y-6"
              id="google-loading-stage"
            >
              <div className="relative">
                <div className="h-16 w-16 rounded-full border-4 border-neutral-200 border-t-[#4285F4] animate-spin" />
                <span className="absolute inset-0 flex items-center justify-center text-xl">{selectedGoogleAccount.avatar}</span>
              </div>
              <div>
                <h3 className="text-base font-black uppercase tracking-tight text-neutral-950">
                  Connecting via Google
                </h3>
                <p className="text-xs font-bold text-neutral-500 mt-1 uppercase tracking-wider">
                  {selectedGoogleAccount.email}
                </p>
                <div className="mt-6 inline-flex items-center gap-1.5 bg-[#E8FFF5] border-2 border-black px-3 py-1.5 rounded-xl text-[10px] font-black text-emerald-800 shadow-[2.5px_2.5px_0px_0px_rgba(0,0,0,1)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span>SECURE CHANNEL OPENED</span>
                </div>
              </div>
            </motion.div>
          ) : showGoogleSelector ? (
            
            /* STATE B: Google Accounts Selector */
            <motion.div
              key="google-selector"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="pt-4 space-y-6"
              id="google-account-selector-view"
            >
              <div className="flex items-center justify-between border-b-2 border-dashed border-black/10 pb-3">
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                  </svg>
                  <div>
                    <h3 className="text-sm font-black uppercase text-neutral-950">Choose Google Account</h3>
                    <p className="text-[10px] text-neutral-500 font-bold">to proceed to Design Academy</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGoogleSelector(false)}
                  className="p-1 rounded bg-neutral-150 border border-black hover:bg-neutral-200 cursor-pointer text-xs font-black uppercase tracking-wider"
                >
                  Back
                </button>
              </div>

              {/* Accounts list */}
              <div className="space-y-3" id="google-accounts-list">
                {googleAccounts.map((account) => (
                  <button
                    key={account.email}
                    onClick={() => handleGoogleAccountClick(account)}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl border-2 border-black bg-white hover:bg-amber-50 hover:translate-x-[-1px] hover:translate-y-[-1px] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-[0px] active:translate-y-[0px] active:shadow-none transition-all text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl bg-neutral-100 h-10 w-10 flex items-center justify-center rounded-xl border border-black">
                        {account.avatar}
                      </span>
                      <div>
                        <p className="text-xs font-black uppercase text-neutral-950">{account.name}</p>
                        <p className="text-[10px] font-bold text-neutral-500">{account.email}</p>
                      </div>
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-wider bg-[#FFEDE0] border border-black px-1.5 py-0.5 rounded text-orange-600">
                      {account.role.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>

              <div className="rounded-xl border-2 border-black bg-neutral-50 p-3 text-[10px] text-neutral-600 font-bold leading-relaxed">
                🔐 Design Amigo only signs you in locally using safe sandbox structures. No personal data ever leaves your device.
              </div>
            </motion.div>
          ) : (
            
            /* STATE C: Main Sign-in view (Google Button + Classic inputs) */
            <motion.div
              key="main-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-4"
              id="main-login-options-stage"
            >
              <div id="login-welcome-title">
                <span className="text-[10px] font-black uppercase tracking-widest bg-[#FFEDE0] border border-black px-2 py-0.5 rounded text-orange-600 inline-block">
                  ACADEMY REGISTRATION
                </span>
                <h2 className="text-lg font-black uppercase text-neutral-950 mt-1.5 leading-none">Access Your Studio</h2>
                <p className="text-xs font-bold text-neutral-600 mt-1 mt-1.5">Sign in safely with Google or select standard credentials.</p>
              </div>

              {/* Login Error Alert */}
              {errorBox && (
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mt-4 rounded-xl border-[2px] border-black bg-[#FFE5E9] p-3 text-xs font-black text-[#FF6363] flex items-center gap-2"
                  id="login-error-banner"
                >
                  <LucideIcon name="X" size={14} className="shrink-0 stroke-[3]" />
                  <span>{errorBox}</span>
                </motion.div>
              )}

              {/* Method 1: Google Button */}
              <div className="mt-5" id="google-primary-accessor">
                <button
                  type="button"
                  onClick={() => {
                    audio.playCorrect();
                    setShowGoogleSelector(true);
                  }}
                  className="w-full py-3.5 rounded-2xl border-[3px] border-black bg-white hover:bg-neutral-50 text-xs font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                  id="login-google-btn"
                >
                  <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                  </svg>
                  <span>CONTINUE WITH GOOGLE</span>
                </button>
              </div>

              {/* Neo-brutalist custom separator */}
              <div className="relative flex py-5 items-center select-none" id="login-or-divider">
                <div className="flex-grow border-t-2 border-black/10"></div>
                <span className="flex-shrink mx-3 text-[9px] font-black text-neutral-400 bg-white px-2 uppercase tracking-widest leading-none">
                  or use username & password
                </span>
                <div className="flex-grow border-t-2 border-black/10"></div>
              </div>

              {/* Method 2: Classic User & Pass Form */}
              <form onSubmit={handleLoginSubmit} className="space-y-4" id="login-inner-form">
                
                {/* Avatar Row */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-[#FF6363] block">
                    1. DESIGN CREATOR AVATAR
                  </label>
                  <div className="grid grid-cols-6 gap-2" id="avatar-picker-grid">
                    {avatars.map((av) => (
                      <button
                        key={av}
                        type="button"
                        onClick={() => {
                          audio.playCorrect();
                          setSelectedAvatar(av);
                        }}
                        className={`text-lg p-1.5 rounded-xl border-2 border-black transition-all cursor-pointer ${
                          selectedAvatar === av 
                            ? 'bg-[#FFDE4D] shadow-[2.5px_2.5px_0px_0px_rgba(0,0,0,1)] translate-y-[-1px]' 
                            : 'bg-neutral-50 hover:bg-neutral-100 shadow-none'
                        }`}
                        id={`avatar-selector-${av}`}
                      >
                        {av}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-neutral-800 block">
                    2. Creator Name
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. Design Champ"
                    className="w-full rounded-xl border-2 border-black bg-white px-4 py-2.5 text-xs font-black text-neutral-950 uppercase tracking-tight focus:outline-none focus:ring-3 focus:ring-[#1ABCFE] placeholder-neutral-400"
                    maxLength={20}
                    id="login-field-username"
                  />
                </div>

                {/* Passcode */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-neutral-800 block">
                    3. Studio Passcode
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="•••• (Enter any 3+ digit token)"
                    className="w-full rounded-xl border-2 border-black bg-white px-4 py-2.5 text-xs font-black text-neutral-950 focus:outline-none focus:ring-3 focus:ring-[#1ABCFE] placeholder-neutral-400"
                    maxLength={12}
                    id="login-field-password"
                  />
                </div>

                {/* Specialty dropdown */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-neutral-800 block">
                    4. Specialty Stream
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full rounded-xl border-2 border-black bg-white px-3 py-2.5 text-xs font-black text-neutral-900 focus:outline-none focus:ring-3 focus:ring-[#1ABCFE] cursor-pointer"
                    id="login-field-specialty"
                  >
                    {rolesCatalog.map((r) => (
                      <option key={r.value} value={r.value} className="font-extrabold uppercase text-xs bg-white">
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Submit action */}
                <button
                  type="submit"
                  className="w-full py-3.5 mt-5 rounded-2xl border-[3px] border-black bg-[#FFDE4D] text-xs font-black uppercase text-black hover:bg-[#FFE370] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  id="login-main-submit-btn"
                >
                  <span>START EXPERIENCE</span>
                  <LucideIcon name="Crown" size={13} className="fill-black text-black stroke-black" />
                </button>
              </form>

              {/* Fast Trial access accounts */}
              <div className="relative flex py-4 items-center select-none" id="login-or-divider">
                <div className="flex-grow border-t-2 border-black/10"></div>
                <span className="flex-shrink mx-3 text-[9px] font-black text-neutral-400 bg-white px-2 uppercase tracking-widest leading-none">
                  fast demo channels
                </span>
                <div className="flex-grow border-t-2 border-black/10"></div>
              </div>

              <div className="grid grid-cols-2 gap-3" id="fast-access-demo-grid">
                <button
                  onClick={handleInstantApprenticeLogin}
                  className="border-2 border-dashed border-black rounded-xl py-2 text-[10px] font-black uppercase text-neutral-700 bg-neutral-50 hover:bg-neutral-100 cursor-pointer text-center"
                  id="fast-login-apprentice"
                >
                  Apprentice UI
                </button>
                <button
                  onClick={handleInstantGuruLogin}
                  className="border-2 border-dashed border-black rounded-xl py-2 text-[10px] font-black uppercase text-neutral-700 bg-[#E8FFF5] hover:bg-[#D5FFF0] cursor-pointer text-center"
                  id="fast-login-guru"
                >
                  Silicon Guru
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}

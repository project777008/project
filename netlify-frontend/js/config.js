// ════════════════════════════════════════════════════════════
//  config.js — OD System Configuration
//  ⚡ ONE LINE TO CHANGE for Railway deployment:
//     Set RAILWAY_URL below to your Railway backend URL.
// ════════════════════════════════════════════════════════════

const RAILWAY_URL = 'https://YOUR-APP-NAME.up.railway.app'; // ← change this after Railway deploy

// Auto-detects local dev vs production.
// In dev (localhost / 127.0.0.1 / file://), uses localhost:5000.
// In production, uses RAILWAY_URL above.
const IS_DEV = (
  location.hostname === 'localhost' ||
  location.hostname === '127.0.0.1' ||
  location.protocol === 'file:'
);

const API_BASE = IS_DEV ? 'http://localhost:5000' : RAILWAY_URL;

// ─── Firebase Project Config ───────────────────────────────
const FIREBASE_CONFIG = {
  apiKey:            'AIzaSyDutDZHHlYxZyEBjZhZGyw_O3DDE1VCXgk',
  authDomain:        'od-system-4c5df.firebaseapp.com',
  projectId:         'od-system-4c5df',
  storageBucket:     'od-system-4c5df.firebasestorage.app',
  messagingSenderId: '1031961433512',
  appId:             '1:1031961433512:web:ebb2681e1e3803b3a5799d',
  measurementId:     'G-8C4KHQE6F0'
};

// ─── Debug logging helper ──────────────────────────────────
// Only logs in dev mode. Safe to leave in — silent in production.
function devLog(...args) {
  if (IS_DEV) console.log('[OD-DEV]', ...args);
}

devLog('Environment:', IS_DEV ? 'DEVELOPMENT' : 'PRODUCTION');
devLog('API_BASE:', API_BASE);

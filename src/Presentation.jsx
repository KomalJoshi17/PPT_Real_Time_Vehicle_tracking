import React, { useState, useEffect, useCallback } from 'react';
import { 
  Map, 
  Navigation, 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  Radio, 
  Database, 
  Monitor, 
  Play, 
  FastForward,
  ShieldCheck,
  Layout,
  ArrowRight,
  MapPin,
  Car,
  ChevronLeft,
  ChevronRight,
  Server
} from 'lucide-react';

// --- Reusable UI Components ---

const StatusBadge = ({ status, colorClass, icon: Icon }) => (
  <div className={`flex items-center space-x-2 px-4 py-2 rounded-full border ${colorClass} bg-opacity-10 backdrop-blur-sm`}>
    {Icon && <Icon size={16} />}
    <span className="font-semibold text-sm tracking-wide uppercase">{status}</span>
  </div>
);

const Card = ({ title, children, icon: Icon, className = "" }) => (
  <div className={`bg-slate-800/50 border border-slate-700 p-6 rounded-xl shadow-lg backdrop-blur-sm ${className}`}>
    {title && (
      <h3 className="text-xl font-bold text-slate-100 mb-4 flex items-center space-x-3">
        {Icon && <Icon className="text-blue-400" size={24} />}
        <span>{title}</span>
      </h3>
    )}
    <div className="text-slate-300 leading-relaxed">
      {children}
    </div>
  </div>
);

// --- Slides ---

const Slide1 = () => (
  <div className="relative w-full h-full flex flex-col items-center justify-center text-center px-8 overflow-hidden">
    {/* Abstract Map Background */}
    <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-slate-500" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        {/* Mock Routes */}
        <path d="M 100 100 Q 300 150 500 400 T 900 200" fill="none" stroke="#3b82f6" strokeWidth="2" opacity="0.5" strokeDasharray="5,5" />
        <circle cx="500" cy="400" r="8" fill="#3b82f6" />
        <circle cx="900" cy="200" r="8" fill="#ef4444" />
      </svg>
    </div>
    
    <div className="relative z-10 space-y-8 max-w-4xl">
      <div className="inline-block px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 font-medium text-sm mb-4 tracking-widest uppercase">
        System Architecture & UI
      </div>
      <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-400 tracking-tight">
        Real-Time Vehicle<br/>Tracking System
      </h1>
      <p className="text-xl md:text-2xl text-slate-400 font-light">
        A calm, modern, and operationally focused dashboard.
      </p>
      <div className="pt-12 border-t border-slate-700/50 inline-block">
        <p className="text-slate-300 text-lg">Presented by</p>
        <p className="text-2xl font-semibold text-slate-100 mt-1">Komal Joshi</p>
      </div>
    </div>
  </div>
);

const Slide2 = () => (
  <div className="w-full h-full flex flex-col justify-center px-12 max-w-6xl mx-auto space-y-8">
    <h2 className="text-4xl font-bold text-slate-100 mb-8">Project Overview & Objectives</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <Card title="Purpose" icon={Navigation} className="border-t-4 border-t-blue-500">
        <p>To monitor multiple vehicles in real-time with a clear, calm UI that reduces cognitive load for operators.</p>
      </Card>
      
      <Card title="Key Objectives" icon={CheckCircle} className="border-t-4 border-t-green-500">
        <ul className="space-y-3 list-none">
          <li className="flex items-start"><span className="text-green-400 mr-2">✓</span> Real-time live map with smooth marker animation</li>
          <li className="flex items-start"><span className="text-green-400 mr-2">✓</span> Geofence visualization & event handling</li>
          <li className="flex items-start"><span className="text-green-400 mr-2">✓</span> Command center side panel for triage</li>
          <li className="flex items-start"><span className="text-green-400 mr-2">✓</span> Scalable status & alerts flow</li>
        </ul>
      </Card>

      <Card title="Outcome" icon={ShieldCheck} className="border-t-4 border-t-purple-500">
        <p>A production-ready User Experience that perfectly balances <strong>clarity</strong>, <strong>speed</strong>, and <strong>reliability</strong> under high data loads.</p>
      </Card>
    </div>
  </div>
);

const Slide3 = () => (
  <div className="w-full h-full flex flex-col justify-center px-12 max-w-6xl mx-auto">
    <h2 className="text-4xl font-bold text-slate-100 mb-12">Live Map Interface & Data Flow</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div className="space-y-6">
        <Card title="The Experience" icon={Map}>
          <ul className="space-y-4">
            <li className="flex items-center space-x-3"><Car className="text-slate-400" size={20} /> <span>5 vehicles on predefined, distinct routes.</span></li>
            <li className="flex items-center space-x-3"><Radio className="text-slate-400" size={20} /> <span>Smooth interpolation between GPS points (no teleporting).</span></li>
            <li className="flex items-center space-x-3"><Monitor className="text-slate-400" size={20} /> <span>Popups with Driver, Trip ID, Speed, and ETA.</span></li>
            <li className="flex items-center space-x-3"><MapPin className="text-slate-400" size={20} /> <span>Toggle geofences without losing map state.</span></li>
          </ul>
        </Card>
      </div>

      <div className="bg-slate-800/30 p-8 rounded-2xl border border-slate-700">
        <h3 className="text-lg font-semibold text-slate-300 mb-6 text-center">System Data Flow</h3>
        <div className="flex flex-col space-y-4 relative">
          <div className="flex items-center justify-center p-4 bg-slate-800 border border-slate-600 rounded-lg shadow-md">
            <Server className="text-blue-400 mr-3" /> WebSocket / Simulated Stream
          </div>
          <div className="flex justify-center text-slate-500"><ArrowRight className="rotate-90" /></div>
          <div className="flex items-center justify-center p-4 bg-slate-800 border border-slate-600 rounded-lg shadow-md">
            <Database className="text-green-400 mr-3" /> Global State Store
          </div>
          <div className="flex justify-center text-slate-500"><ArrowRight className="rotate-90" /></div>
          <div className="flex items-center justify-center p-4 bg-slate-800 border border-slate-600 rounded-lg shadow-md">
            <Layout className="text-purple-400 mr-3" /> UI Render (Client Map, Markers)
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Slide4 = () => (
  <div className="w-full h-full flex flex-col justify-center px-12 max-w-6xl mx-auto">
    <h2 className="text-4xl font-bold text-slate-100 mb-6">Vehicle Lifecycle & Status Management</h2>
    <p className="text-xl text-slate-400 mb-12">Consistent colors and statuses across map, side panel, and alerts.</p>
    
    <div className="flex flex-wrap items-center justify-center gap-4 mb-16 p-8 bg-slate-800/30 rounded-2xl border border-slate-700">
      <StatusBadge status="Idle" colorClass="text-slate-400 border-slate-500 bg-slate-500" />
      <ArrowRight className="text-slate-600" />
      <StatusBadge status="In Progress" colorClass="text-green-400 border-green-500 bg-green-500" />
      <ArrowRight className="text-slate-600" />
      <StatusBadge status="Delayed" colorClass="text-amber-400 border-amber-500 bg-amber-500" />
      <ArrowRight className="text-slate-600" />
      <StatusBadge status="Alert" colorClass="text-red-400 border-red-500 bg-red-500" icon={AlertTriangle} />
      <ArrowRight className="text-slate-600" />
      <StatusBadge status="Arrived" colorClass="text-blue-400 border-blue-500 bg-blue-500" />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card title="Business Rules">
        <ul className="list-disc list-inside space-y-2">
          <li>Delays never occur at trip start.</li>
          <li>Delays trigger only after specific time/distance thresholds.</li>
          <li>Auto-transition back to <strong>Idle</strong> after <strong>Arrived</strong> for reusability.</li>
        </ul>
      </Card>
      <Card title="Visual Consistency">
        <p>The state engine guarantees that a vehicle's status is visually identical whether you are looking at the map marker, the detailed side-panel drawer, or a toast notification.</p>
      </Card>
    </div>
  </div>
);

const Slide5 = () => (
  <div className="w-full h-full flex flex-col justify-center px-12 max-w-6xl mx-auto">
    <h2 className="text-4xl font-bold text-slate-100 mb-4">Alerts & Acknowledgment Flow</h2>
    <div className="inline-block px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 font-medium text-sm mb-12 tracking-wide uppercase">
      Design Principle: Informative, Not Noisy
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div className="space-y-6">
        <h3 className="text-2xl font-semibold text-slate-200 border-b border-slate-700 pb-2">Live Alerts (Auto-managed)</h3>
        <ul className="space-y-4 text-slate-300">
          <li>• Triggered on: En route, Delayed, Arrived, Pickup reached.</li>
          <li>• Auto-dismisses after a timeout.</li>
          <li>• Capped count to prevent screen clutter.</li>
          <li>• Clickable: Instantly pans map to the vehicle.</li>
        </ul>

        <h3 className="text-2xl font-semibold text-slate-200 border-b border-slate-700 pb-2 mt-8">Action Required (Exceptions)</h3>
        <ul className="space-y-4 text-slate-300">
          <li>• Triggered by route deviations or extreme ETA spikes.</li>
          <li>• Vehicle status changes to <span className="text-red-400 font-bold">Alert</span>.</li>
          <li>• Requires manual operator acknowledgment to clear and resume trip.</li>
        </ul>
      </div>

      <div className="flex flex-col items-center justify-center bg-slate-900 rounded-2xl border border-slate-700 p-8 shadow-2xl relative overflow-hidden">
        {/* Mock Notification UI */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-amber-500"></div>
        <div className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 shadow-lg mb-4 animate-pulse">
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-500/20 text-red-400 rounded-lg">
                <AlertTriangle size={20} />
              </div>
              <div>
                <h4 className="text-slate-100 font-semibold">Route Deviation Detected</h4>
                <p className="text-slate-400 text-sm">Vehicle 04 • Trip ID: TR-892</p>
              </div>
            </div>
            <span className="text-xs text-slate-500">Just now</span>
          </div>
          <div className="mt-4 flex justify-end space-x-3">
            <button className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">Locate</button>
            <button className="px-4 py-2 text-sm font-medium bg-red-500/20 text-red-400 border border-red-500/50 rounded-lg hover:bg-red-500/30 transition-colors">Acknowledge</button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Slide6 = () => (
  <div className="w-full h-full flex flex-col justify-center px-12 max-w-6xl mx-auto">
    <h2 className="text-4xl font-bold text-slate-100 mb-12">Geofencing & Pickup Notifications</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      {/* Visual representation of Geofences */}
      <div className="relative w-full aspect-video bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden flex items-center justify-center">
        {/* Mock Map Grid */}
        <div className="absolute inset-0 opacity-10">
           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
             <pattern id="grid-small" width="20" height="20" patternUnits="userSpaceOnUse">
               <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#fff" strokeWidth="0.5" />
             </pattern>
             <rect width="100%" height="100%" fill="url(#grid-small)" />
           </svg>
        </div>
        
        {/* Office Geofence */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-48 h-48 border-2 border-blue-500 bg-blue-500/10 rounded-full flex items-center justify-center relative">
            <span className="text-blue-400 font-bold uppercase tracking-wider text-xs absolute -top-6">HQ Office</span>
            {/* Vehicle entering pulse */}
            <div className="absolute w-6 h-6 bg-blue-400 rounded-full shadow-[0_0_15px_rgba(96,165,250,0.8)] animate-ping opacity-75"></div>
            <div className="absolute w-4 h-4 bg-white rounded-full"></div>
          </div>
        </div>

        {/* Pickup Geofences */}
        <div className="absolute top-1/4 left-1/4 w-16 h-16 border border-orange-500 bg-orange-500/10 rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-16 h-16 border border-orange-500 bg-orange-500/10 rounded-full"></div>
      </div>

      <div className="space-y-6">
        <Card title="Geofence Mechanics" icon={MapPin}>
          <ul className="space-y-3">
            <li><strong className="text-blue-400">Office Zone:</strong> Defined by a blue polygon/circle. Entering triggers trip completion ("Arrived").</li>
            <li><strong className="text-orange-400">Pickup Zones:</strong> Defined by orange circles.</li>
            <li><strong>Visual Feedback:</strong> Map marker pulses and geofence highlights on entry.</li>
          </ul>
        </Card>

        <Card title="Pickup Notifications" icon={Radio}>
          <ul className="space-y-3">
            <li>Single-trigger alerts per stop to prevent spam.</li>
            <li>Includes Employee Name and Driver context.</li>
            <li>Auto-clears to maintain a calm interface.</li>
          </ul>
        </Card>
      </div>
    </div>
  </div>
);

const Slide7 = () => (
  <div className="w-full h-full flex flex-col justify-center px-12 max-w-6xl mx-auto">
    <h2 className="text-4xl font-bold text-slate-100 mb-12">Trip Playback & Reusability</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div className="space-y-8">
        <div>
          <h3 className="text-2xl font-semibold text-slate-200 mb-4 flex items-center"><Play className="mr-2 text-blue-400"/> Deterministic Playback</h3>
          <p className="text-slate-400 leading-relaxed">
            Select any completed trip to replay its exact path deterministically. 
            View geofence events and status changes precisely as they occurred along the timeline.
          </p>
        </div>
        
        <div>
          <h3 className="text-2xl font-semibold text-slate-200 mb-4 flex items-center"><Clock className="mr-2 text-green-400"/> System Reusability</h3>
          <p className="text-slate-400 leading-relaxed">
            Once a vehicle arrives and completes its trip, it transitions to <strong>Idle</strong>. 
            Operators can call the driver to reset position and initialize a new trip without ever refreshing the page.
          </p>
        </div>
      </div>

      {/* Mock Playback UI */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-8 flex flex-col justify-center">
        <h4 className="text-slate-300 font-medium mb-6 text-center">Historical Trip Replay: TR-409</h4>
        
        {/* Playback Controls */}
        <div className="flex items-center justify-center space-x-6 mb-8">
          <button className="p-3 bg-slate-700 rounded-full hover:bg-slate-600 transition text-slate-300"><Play size={24} fill="currentColor" /></button>
          <div className="flex space-x-2 bg-slate-900 rounded-lg p-1 border border-slate-700">
            <button className="px-3 py-1 rounded bg-slate-700 text-white text-sm font-bold">1x</button>
            <button className="px-3 py-1 rounded hover:bg-slate-800 text-slate-400 text-sm font-bold transition">5x</button>
            <button className="px-3 py-1 rounded hover:bg-slate-800 text-slate-400 text-sm font-bold transition flex items-center"><FastForward size={14} className="mr-1"/> 10x</button>
          </div>
        </div>

        {/* Scrubber */}
        <div className="relative w-full h-12 flex items-center">
          {/* Track */}
          <div className="absolute w-full h-2 bg-slate-700 rounded-full"></div>
          {/* Progress */}
          <div className="absolute w-2/3 h-2 bg-blue-500 rounded-full"></div>
          {/* Playhead */}
          <div className="absolute left-2/3 w-4 h-4 bg-white rounded-full shadow transform -translate-x-1/2 cursor-pointer border-2 border-blue-500"></div>
          
          {/* Timeline Events */}
          <div className="absolute left-[10%] top-6 w-2 h-2 rounded-full bg-orange-400"></div>
          <div className="absolute left-[45%] top-6 w-2 h-2 rounded-full bg-amber-400"></div>
          <div className="absolute left-[80%] top-6 w-2 h-2 rounded-full bg-orange-400"></div>
          
          <div className="absolute w-full flex justify-between top-8 text-xs text-slate-500 font-medium">
            <span>08:00 AM</span>
            <span>08:45 AM</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Slide8 = () => (
  <div className="w-full h-full flex flex-col justify-center px-12 max-w-6xl mx-auto">
    <h2 className="text-4xl font-bold text-slate-100 mb-12">Testing & Reliability Approach</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card title="Unit & Integration Tests" icon={ShieldCheck}>
        <p className="text-sm text-slate-400 mb-4">Using React Testing Library + Jest</p>
        <ul className="space-y-4">
          <li className="flex items-start"><CheckCircle className="text-green-500 mr-3 mt-1 shrink-0" size={18} /> <span><strong>Status Transitions:</strong> Verifying lifecycle rules (Idle → Progress → Arrived).</span></li>
          <li className="flex items-start"><CheckCircle className="text-green-500 mr-3 mt-1 shrink-0" size={18} /> <span><strong>Geofence Logic:</strong> Entry/exit detection and toast generation.</span></li>
          <li className="flex items-start"><CheckCircle className="text-green-500 mr-3 mt-1 shrink-0" size={18} /> <span><strong>Alert Flow:</strong> Generation, auto-dismiss limits, and click-to-pan actions.</span></li>
          <li className="flex items-start"><CheckCircle className="text-green-500 mr-3 mt-1 shrink-0" size={18} /> <span><strong>UI Components:</strong> Acknowledgment drawer behavior and side panel filtering accuracy.</span></li>
        </ul>
      </Card>

      <Card title="Architecture Reliability" icon={Server}>
        <ul className="space-y-6">
          <li>
            <strong className="text-blue-400 block mb-1">State Separation</strong>
            Clear boundaries between Global UI state (vehicles, trips) and Local state (dropdowns, UI controls) prevents unnecessary re-renders.
          </li>
          <li>
            <strong className="text-blue-400 block mb-1">Deterministic Logic</strong>
            Playback and tracking use strictly deterministic math for interpolation, preventing map "jitter" or teleporting markers.
          </li>
          <li>
            <strong className="text-blue-400 block mb-1">Test Environment</strong>
            Heavily mocked timers and simulated WebSocket streams ensure CI/CD pipeline tests are completely flake-free.
          </li>
        </ul>
      </Card>
    </div>
  </div>
);

const Slide9 = () => (
  <div className="w-full h-full flex flex-col justify-center px-12 max-w-6xl mx-auto">
    <h2 className="text-4xl font-bold text-slate-100 mb-12">Architecture & Component Design</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
      <Card title="Frontend Arch" icon={Layout}>
        <ul className="space-y-2 text-sm">
          <li>• Strict Container vs Presentational component split.</li>
          <li>• Global Context for Vehicles, Alerts, Geofences.</li>
          <li>• Route arrays split into planned vs completed segments.</li>
        </ul>
      </Card>
      <Card title="Design System" icon={MapPin}>
         <ul className="space-y-2 text-sm">
          <li>• Semantic Status color tokens.</li>
          <li>• Consistent padding, spacing, and typography scales.</li>
          <li>• Calm, purposeful animations (no flashy distractions).</li>
        </ul>
      </Card>
      <Card title="A11y & Responsive" icon={Monitor}>
         <ul className="space-y-2 text-sm">
          <li>• WCAG 2.1 Compliant.</li>
          <li>• ARIA labels and full Keyboard Navigation.</li>
          <li>• Fluid layouts supporting Desktop, Tablet, and Mobile views.</li>
        </ul>
      </Card>
    </div>

    {/* Component Map */}
    <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 flex flex-col items-center">
      <h3 className="text-slate-400 font-medium mb-4 uppercase tracking-widest text-sm">Simplified Component Tree</h3>
      <div className="flex flex-col items-center space-y-4 w-full max-w-2xl">
        <div className="w-full text-center py-3 bg-blue-600/20 border border-blue-500/50 rounded text-blue-300 font-bold">AppProvider (Global State)</div>
        <ArrowRight className="rotate-90 text-slate-600" size={20} />
        <div className="flex w-full space-x-4">
          <div className="flex-1 text-center py-3 bg-slate-700 rounded border border-slate-600 text-slate-200">MapContainer</div>
          <div className="flex-1 text-center py-3 bg-slate-700 rounded border border-slate-600 text-slate-200">CommandCenterPanel</div>
          <div className="flex-1 text-center py-3 bg-slate-700 rounded border border-slate-600 text-slate-200">AlertManager</div>
        </div>
      </div>
    </div>
  </div>
);

const Slide10 = () => (
  <div className="w-full h-full flex flex-col justify-center items-center text-center px-12 max-w-4xl mx-auto">
    <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-12">
      Future Enhancements & Closing
    </h2>
    
    <div className="grid grid-cols-2 gap-8 w-full mb-12 text-left">
      <div className="bg-slate-800/40 p-6 rounded-xl border border-slate-700">
        <h3 className="text-xl font-bold text-slate-200 mb-4 border-b border-slate-700 pb-2">Next Steps</h3>
        <ul className="space-y-3 text-slate-300">
          <li className="flex items-center space-x-2"><ArrowRight size={16} className="text-blue-400"/> <span>Real WebSocket GPS integration</span></li>
          <li className="flex items-center space-x-2"><ArrowRight size={16} className="text-blue-400"/> <span>Historical analytics dashboards</span></li>
          <li className="flex items-center space-x-2"><ArrowRight size={16} className="text-blue-400"/> <span>Alert grouping & severity levels</span></li>
          <li className="flex items-center space-x-2"><ArrowRight size={16} className="text-blue-400"/> <span>Role-based access control</span></li>
          <li className="flex items-center space-x-2"><ArrowRight size={16} className="text-blue-400"/> <span>Performance tuning for 500+ vehicles</span></li>
        </ul>
      </div>
      
      <div className="bg-slate-800/40 p-6 rounded-xl border border-slate-700 flex flex-col justify-center">
        <h3 className="text-xl font-bold text-slate-200 mb-4 border-b border-slate-700 pb-2">The Goal</h3>
        <p className="text-lg text-slate-300 italic mb-4">
          "A calm, production-ready command center that scales. Built for clarity during both routine operations and sudden exceptions."
        </p>
      </div>
    </div>

    <div className="mt-8 pt-8 border-t border-slate-700 w-full text-center">
      <p className="text-2xl font-bold text-slate-100">Thank You</p>
      <p className="text-slate-400 mt-2">Presented by Komal Joshi</p>
    </div>
  </div>
);

// --- Main App Component ---

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    Slide1, Slide2, Slide3, Slide4, Slide5, 
    Slide6, Slide7, Slide8, Slide9, Slide10
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className="flex flex-col w-full h-screen bg-slate-900 text-slate-50 font-sans overflow-hidden selection:bg-blue-500/30">
      
      {/* Slide Content Area */}
      <div className="flex-1 relative overflow-hidden">
        {/* Simple transition wrapper */}
        <div 
          key={currentSlide}
          className="absolute inset-0 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out"
        >
          <CurrentSlideComponent />
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="h-16 border-t border-slate-800 bg-slate-900/80 backdrop-blur-md flex items-center justify-between px-6 z-50">
        <div className="flex items-center space-x-4">
          <span className="text-slate-400 text-sm font-medium tracking-widest uppercase">
            Komal Joshi • Vehicle Tracking
          </span>
        </div>
        
        <div className="flex items-center space-x-6 text-slate-400">
          <button 
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="p-2 rounded hover:bg-slate-800 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 transition"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={24} />
          </button>
          
          <div className="text-sm font-mono tracking-widest">
            {String(currentSlide + 1).padStart(2, '0')} / {slides.length}
          </div>
          
          <button 
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="p-2 rounded hover:bg-slate-800 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 transition"
            aria-label="Next Slide"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="h-1 bg-slate-800 w-full absolute bottom-0">
        <div 
          className="h-full bg-blue-500 transition-all duration-300 ease-out"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
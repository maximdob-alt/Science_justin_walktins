"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  Flame, 
  Wind, 
  Sun, 
  Droplet, 
  ShieldCheck, 
  Activity, 
  Menu, 
  X, 
  AlertTriangle,
  Leaf,
  CloudLightning,
  ChevronRight,
  Gauge
} from "lucide-react";

export default function AcidRainPortal() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<"home" | "impact" | "reach" | "solutions">("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollYPercent, setScrollYPercent] = useState(0);

  // Section 1: pH Laboratory State
  const [ph, setPh] = useState(7.0);
  const [phIons, setPhIons] = useState<{ id: number; size: number; left: number; delay: number; duration: number; randX: number }[]>([]);

  // Section 2: Ecosystem Decay Slider State
  const [ecoSlider, setEcoSlider] = useState(50);

  // Section 3: Wind Simulator State
  const [windStrength, setWindStrength] = useState<"none" | "moderate" | "gale">("none");
  const [windStreaks, setWindStreaks] = useState<{ id: number; top: number; delay: number; duration: number; width: number; randY: number }[]>([]);

  // Section 4: Energy Switcher State
  const [energySource, setEnergySource] = useState<"fossil" | "clean">("fossil");
  const [skyParticles, setSkyParticles] = useState<{ id: number; size?: number; left: number; delay: number; duration: number; randX: number; type: "smoke" | "leaf" }[]>([]);

  // Track scrolling for global progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const winScroll = window.scrollY;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollYPercent(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync state changes with location hash for back/forward routing support
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#/", "");
      if (["home", "impact", "reach", "solutions"].includes(hash)) {
        setActiveTab(hash as any);
      }
    };
    window.addEventListener("hashchange", handleHash);
    handleHash();
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const navigateTo = (tab: "home" | "impact" | "reach" | "solutions") => {
    setActiveTab(tab);
    window.location.hash = `#/${tab}`;
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // Generate pH scale particles
  useEffect(() => {
    let count = 0;
    if (ph < 4.0) count = 35;
    else if (ph >= 4.0 && ph < 5.0) count = 18;
    else if (ph >= 5.0 && ph < 5.6) count = 8;
    else if (ph >= 5.6 && ph <= 6.0) count = 3;
    else if (ph > 6.0 && ph <= 8.0) count = 1;
    else count = 5; // Alkaline

    const particles = Array.from({ length: count }).map((_, i) => ({
      id: i,
      size: Math.random() * 20 + 8,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: Math.random() * 2 + 2,
      randX: Math.random() * 60 - 30
    }));
    setPhIons(particles);
  }, [ph]);

  // Generate Wind streaks
  useEffect(() => {
    if (windStrength === "none") {
      setWindStreaks([]);
      return;
    }

    const duration = windStrength === "moderate" ? 2.5 : 1.2;
    const count = windStrength === "moderate" ? 12 : 28;

    const generateStreaks = () => {
      return Array.from({ length: count }).map((_, i) => ({
        id: Math.random() + i,
        top: Math.random() * 80 + 10,
        delay: Math.random() * 1.5,
        duration,
        width: Math.random() * 120 + 60,
        randY: Math.random() * 40 - 20
      }));
    };

    setWindStreaks(generateStreaks());
    const timer = setInterval(() => {
      setWindStreaks(prev => [...prev.slice(-count), ...generateStreaks().slice(0, 5)]);
    }, duration * 1000);

    return () => clearInterval(timer);
  }, [windStrength]);

  // Generate Energy Switcher particles (Smoke vs Leaves)
  useEffect(() => {
    const count = energySource === "fossil" ? 22 : 12;
    const type = energySource === "fossil" ? "smoke" : "leaf";

    const generateParticles = () => {
      return Array.from({ length: count }).map((_, i) => ({
        id: Math.random() + i,
        size: type === "smoke" ? Math.random() * 60 + 30 : undefined,
        left: Math.random() * 95,
        delay: Math.random() * 2,
        duration: type === "smoke" ? Math.random() * 3 + 3 : Math.random() * 3 + 2,
        randX: Math.random() * 80 - 40,
        type: type as "smoke" | "leaf"
      }));
    };

    setSkyParticles(generateParticles());
    const intervalTime = energySource === "fossil" ? 1500 : 1800;
    const timer = setInterval(() => {
      setSkyParticles(prev => [...prev.slice(-count), ...generateParticles().slice(0, 4)]);
    }, intervalTime);

    return () => clearInterval(timer);
  }, [energySource]);

  // Get dynamic pH panel styling
  const getPhStyles = () => {
    if (ph < 4.0) {
      return {
        bg: "bg-red-950/20 border-red-500/30",
        text: "text-red-400",
        title: "Severe Acid Rain (Extremely Dangerous)",
        desc: "Highly toxic to ecosystems. Fish eggs die instantly, tree protective leaf cuticles melt, and heavy metals leach into soils."
      };
    } else if (ph >= 4.0 && ph < 5.0) {
      return {
        bg: "bg-orange-950/20 border-orange-500/30",
        text: "text-orange-400",
        title: "Acid Rain (Harmful to Environment)",
        desc: "Lakes begin to lose biodiversity. Microorganisms die off, and trees face nutrient deficiency due to acid leaching."
      };
    } else if (ph >= 5.0 && ph < 5.6) {
      return {
        bg: "bg-yellow-950/20 border-yellow-500/30",
        text: "text-yellow-400",
        title: "Elevated Acidity",
        desc: "Marginally below normal rain pH. Sensitive aquatic insects like mayflies start to disappear from lakes."
      };
    } else if (ph >= 5.6 && ph <= 6.0) {
      return {
        bg: "bg-slate-900/60 border-slate-800",
        text: "text-lime-400",
        title: "Normal Atmospheric Rain (pH 5.6)",
        desc: "Clean rain is slightly acidic because carbon dioxide in the air naturally dissolves into it, forming mild carbonic acid."
      };
    } else if (ph > 6.0 && ph <= 8.0) {
      return {
        bg: "bg-slate-900/60 border-slate-800",
        text: "text-emerald-400",
        title: "Neutral Water (pH 7.0)",
        desc: "Healthy stream water, rivers, and tap water sit in this range, providing optimal conditions for life."
      };
    } else {
      return {
        bg: "bg-blue-950/20 border-blue-500/30",
        text: "text-blue-400",
        title: "Alkaline Water",
        desc: "High pH scale. Common for ocean water (pH 8.1) or cleaning agents like ammonia. Unnatural for precipitation."
      };
    }
  };

  const phStyles = getPhStyles();
  const intensity = Math.pow(10, 5.6 - ph);

  return (
    <div className="bg-slate-950 text-slate-100 font-sans selection:bg-lime-400/20 selection:text-lime-400 min-h-screen flex flex-col overflow-x-hidden">
      
      {/* Global Scroll Progress Indicator */}
      <div 
        id="scroll-indicator" 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-teal-500 via-lime-400 to-red-500 z-50 transition-all duration-100"
        style={{ width: `${scrollYPercent}%` }}
      ></div>

      {/* Header Navigation */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <button onClick={() => navigateTo("home")} className="flex items-center gap-3 group text-left">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-500 via-orange-500 to-lime-400 flex items-center justify-center shadow-lg shadow-red-500/10 group-hover:scale-105 transition-transform duration-300">
              <Droplet className="h-5 w-5 text-slate-950 fill-slate-950" />
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-wider text-slate-100 uppercase block">Acid Rain</span>
              <span className="block text-[10px] text-slate-400 font-medium uppercase tracking-widest -mt-1">Eco-Impact Portal</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center bg-slate-900/60 p-1.5 rounded-full border border-slate-800">
            {(["home", "impact", "reach", "solutions"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => navigateTo(tab)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium tracking-wide uppercase transition-all duration-300 ${
                  activeTab === tab 
                    ? "bg-slate-800 text-lime-400 border border-lime-400/20 shadow-md shadow-lime-400/5" 
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab === "home" ? "Home & Overview" : tab === "impact" ? "Environmental Impact" : tab === "reach" ? "Global Reach" : "Health & Solutions"}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden p-2 text-slate-400 hover:text-white focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 transition-all duration-300">
            <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
              {(["home", "impact", "reach", "solutions"] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => navigateTo(tab)}
                  className={`px-4 py-3 rounded-xl text-left text-sm font-medium uppercase tracking-wider transition-all ${
                    activeTab === tab 
                      ? "bg-slate-800/80 text-lime-400 border-l-4 border-lime-400 pl-3" 
                      : "text-slate-400 hover:bg-slate-800/40"
                  }`}
                >
                  {tab === "home" ? "Home & Overview" : tab === "impact" ? "Environmental Impact" : tab === "reach" ? "Global Reach" : "Health & Solutions"}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content Layout */}
      <main className="flex-grow">
        
        {/* SECTION 1: HOME & OVERVIEW */}
        {activeTab === "home" && (
          <section className="min-h-[calc(100vh-5rem)] py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col justify-center animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Info Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold tracking-wider uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
                  Overview
                </div>
                <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none">
                  Precipitation <br/>
                  <span className="bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent">Altered by Pollution</span>
                </h1>
                <p className="text-slate-300 text-lg leading-relaxed font-light">
                  Acid rain is a type of precipitation, like rain, snow, and fog, that becomes too acidic because of pollution in the atmosphere. Normal rain is slightly acidic already (about pH 5.6), but acid rain can drop below <strong className="text-red-400 font-medium">pH 4</strong>, which is <strong className="text-white font-medium">10 times more acidic</strong> and much more harmful to the environment.
                </p>
                
                {/* Cause and Chemistry cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-all duration-300">
                    <h3 className="font-display font-semibold text-white mb-2 flex items-center gap-2">
                      <span className="text-xl">🏭</span> The Cause
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      It is mainly caused by gases released from factories, vehicles, and power plants burning fossil fuels. These gases mix with water and oxygen in the atmosphere and create acids that fall back to Earth.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-all duration-300">
                    <h3 className="font-display font-semibold text-white mb-2 flex items-center gap-2">
                      <span className="text-xl">🧪</span> Chemical Formation
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Acid rain forms when sulfur dioxide (SO₂) and nitrogen oxides (NOₓ) mix with water vapor in clouds and turn into sulfuric and nitric acid.
                    </p>
                  </div>
                </div>

                {/* Formulas block */}
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/60 font-mono text-xs text-center flex flex-col md:flex-row justify-around items-center gap-2">
                  <div>
                    <span className="text-slate-500">Sulfur Dioxide + Water:</span>
                    <span className="block text-orange-400 text-sm font-semibold mt-1">SO₂ + H₂O → H₂SO₃ / H₂SO₄</span>
                  </div>
                  <div className="h-px w-full md:h-8 md:w-px bg-slate-800"></div>
                  <div>
                    <span className="text-slate-500">Nitrogen Oxides + Water:</span>
                    <span className="block text-lime-400 text-sm font-semibold mt-1">NOₓ + H₂O → HNO₃</span>
                  </div>
                </div>
              </div>

              {/* pH slider column */}
              <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-slate-900/40 backdrop-blur-md border border-slate-800 relative overflow-hidden flex flex-col">
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900/20 to-transparent pointer-events-none"></div>
                
                <div className="relative z-10 space-y-6 flex-grow flex flex-col">
                  <div className="flex justify-between items-center">
                    <h2 className="font-display font-bold text-xl text-white">Interactive pH Laboratory</h2>
                    <span className="text-[10px] tracking-widest font-mono uppercase text-slate-500 flex items-center gap-1">
                      <Activity className="w-3.5 h-3.5 text-red-400 animate-pulse" /> Slider Active
                    </span>
                  </div>

                  {/* Chamber readout */}
                  <div className={`p-6 rounded-2xl border text-center transition-all duration-500 flex flex-col items-center justify-center h-48 ${phStyles.bg}`}>
                    <div className="relative w-full h-20 bg-slate-950/80 rounded-xl overflow-hidden border border-white/5 mb-3 flex items-center justify-center">
                      
                      {/* Floating ions simulation wrapper */}
                      <div className="absolute inset-0 pointer-events-none opacity-80 overflow-hidden">
                        {phIons.map(ion => (
                          <div 
                            key={ion.id} 
                            className={`absolute bottom-0 rounded-full pointer-events-none animate-float-up ${
                              ph < 5.6 
                                ? "bg-gradient-to-t from-red-500/40 to-transparent" 
                                : ph > 6.0 
                                ? "bg-gradient-to-t from-blue-500/30 to-transparent" 
                                : "bg-gradient-to-t from-teal-500/30 to-transparent"
                            }`}
                            style={{
                              width: `${ion.size}px`,
                              height: `${ion.size}px`,
                              left: `${ion.left}%`,
                              animationDelay: `${ion.delay}s`,
                              animationDuration: `${ion.duration}s`,
                              transform: `translateX(${ion.randX}px)`,
                              animationName: "floatUp",
                              animationIterationCount: "infinite",
                              animationTimingFunction: "linear"
                            }}
                          />
                        ))}
                      </div>

                      <span className="relative z-10 font-mono text-2xl font-bold tracking-tight text-white flex items-baseline gap-1">
                        pH <span className="text-4xl text-white">{ph.toFixed(1)}</span>
                      </span>
                    </div>

                    <h4 className="font-display font-semibold text-base text-slate-100">{phStyles.title}</h4>
                    <p className="text-xs text-slate-400 mt-1 max-w-sm">{phStyles.desc}</p>
                  </div>

                  {/* Range Slider */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs font-mono font-medium">
                      <span className="text-red-400">Highly Acidic (pH 1.0)</span>
                      <span className="text-slate-400">Neutral (pH 7.0)</span>
                      <span className="text-blue-400">Alkaline (pH 14.0)</span>
                    </div>
                    
                    <input 
                      type="range" 
                      min="1.0" 
                      max="14.0" 
                      step="0.1" 
                      value={ph}
                      onChange={(e) => setPh(parseFloat(e.target.value))}
                      className="w-full h-2 bg-gradient-to-r from-red-500 via-lime-400 to-blue-600 rounded-lg appearance-none cursor-pointer focus:outline-none accent-slate-100"
                    />

                    {/* Pre-defined Benchmarks */}
                    <div className="grid grid-cols-4 gap-2 pt-2">
                      {[
                        { val: 3.5, label: "Acid Rain", color: "hover:border-red-500/30 text-red-400" },
                        { val: 5.6, label: "Normal Rain", color: "hover:border-lime-400/30 text-lime-400" },
                        { val: 7.0, label: "Pure Water", color: "hover:border-slate-700 text-slate-300" },
                        { val: 10.0, label: "Alkaline", color: "hover:border-blue-500/30 text-blue-400" }
                      ].map(mark => (
                        <button 
                          key={mark.val} 
                          onClick={() => setPh(mark.val)} 
                          className={`p-2 rounded-lg bg-slate-950/60 hover:bg-slate-950 border border-slate-800 transition-all text-center ${mark.color}`}
                        >
                          <span className="block font-mono text-xs font-bold">{mark.val.toFixed(1)}</span>
                          <span className="text-[9px] text-slate-500 uppercase tracking-tight">{mark.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Comparisons note */}
                  {ph < 5.6 ? (
                    <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/80 flex items-start gap-3 transition-opacity duration-300">
                      <AlertTriangle className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-xs font-semibold text-slate-200">
                          Warning: High Acid Level ({intensity >= 10 ? `${Math.round(intensity)}x` : intensity.toFixed(1)}x times more acidic)
                        </h5>
                        <p className="text-[11px] text-slate-400 leading-normal mt-0.5">
                          Compared to normal precipitation (pH 5.6), this level of acidity is {intensity >= 10 ? `${Math.round(intensity)}x` : intensity.toFixed(1)}x times more concentrated. Acid rain damages fish gills and soil structure.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/80 flex items-center gap-3 transition-opacity duration-300 opacity-60">
                      <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                      <p className="text-[11px] text-slate-400 leading-normal">
                        Precipitation in this range holds safe hydrogen ion concentrations, permitting healthy biological growth in lakes and soils.
                      </p>
                    </div>
                  )}

                </div>
              </div>

            </div>
          </section>
        )}

        {/* SECTION 2: ENVIRONMENTAL IMPACT */}
        {activeTab === "impact" && (
          <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto animate-fade-in">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase">Consequences</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white">Environmental Destruction</h2>
              <p className="text-slate-400 text-base leading-relaxed">
                Acid rain has far-reaching effects on our biosphere, fundamentally disrupting water chemistry, damaging soils, and triggering a collapse in biodiversity.
              </p>
            </div>

            {/* Core Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Card 1: Aquatic */}
              <div className="group p-8 rounded-3xl bg-slate-900/30 border border-slate-800/80 hover:border-red-500/20 transition-all duration-500 hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute inset-0 bg-gradient-to-b from-blue-900/5 to-transparent pointer-events-none"></div>
                <div className="space-y-4 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-2xl">🐟</div>
                  <h3 className="font-display font-bold text-xl text-white">Aquatic Ecosystems</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Acid rain lowers the pH levels of lakes, rivers, and streams, making the water too acidic for many organisms to survive. Fish are often the first animals affected in lakes because even small changes in pH can damage their gills and body systems.
                  </p>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    Fish eggs may not hatch properly, and some fish species can die. Frogs and insects are also affected, disrupting food chains and entire freshwater biomes.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-red-400">
                  <span>Vulnerability: Severe</span>
                  <span>pH Limit: ~5.0</span>
                </div>
              </div>

              {/* Card 2: Forests */}
              <div className="group p-8 rounded-3xl bg-slate-900/30 border border-slate-800/80 hover:border-orange-500/20 transition-all duration-500 hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/5 to-transparent pointer-events-none"></div>
                <div className="space-y-4 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-2xl">🌲</div>
                  <h3 className="font-display font-bold text-xl text-white">Forest & Soil Damage</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Acid rain damages forests by removing important nutrients such as calcium and magnesium from the soil. Without these nutrients, trees become weaker, slowing down forest growth even if trees don’t die right away.
                  </p>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    This leaves trees more vulnerable to disease, insects, and harsh weather. It can also release aluminum into the soil, which is highly toxic to plant roots.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-orange-400">
                  <span>Vulnerability: Moderate</span>
                  <span>Soil Leaching: Active</span>
                </div>
              </div>

              {/* Card 3: Biodiversity */}
              <div className="group p-8 rounded-3xl bg-slate-900/30 border border-slate-800/80 hover:border-purple-500/20 transition-all duration-500 hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute inset-0 bg-gradient-to-b from-purple-900/5 to-transparent pointer-events-none"></div>
                <div className="space-y-4 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-2xl">🦋</div>
                  <h3 className="font-display font-bold text-xl text-white">Biodiversity Decline</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Many animals depend on healthy forests, lakes, and rivers to survive. When acid rain damages these environments, animals lose food sources and habitats.
                  </p>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    As ecosystems become more acidic, biodiversity decreases because some species cannot survive the chemical changes and nutritional starvation.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-purple-400">
                  <span>Vulnerability: Critical</span>
                  <span>Ecosystem Loss: High</span>
                </div>
              </div>

            </div>

            {/* Split Comparison Simulator */}
            <div className="mt-16 p-8 rounded-3xl bg-slate-900/20 border border-slate-800 flex flex-col lg:flex-row gap-8 items-center">
              <div className="lg:w-1/2 space-y-4">
                <h3 className="font-display font-bold text-2xl text-white">Visualizing Ecosystem Decay</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Drag the comparison slider below to inspect the visual contrast between a pristine, healthy landscape (pH 6.5) and one degraded by heavy acid rain deposition (pH 3.5).
                </p>
                
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                  <div className="flex justify-between text-xs text-slate-400 font-mono">
                    <span>Healthy State:</span>
                    <span className="text-emerald-400 font-bold">Lush foliage, thriving fish, rich nutrients</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-400 font-mono">
                    <span>Acidified State:</span>
                    <span className="text-red-400 font-bold">Barren soils, dying trees, lifeless lakes</span>
                  </div>
                </div>
              </div>

              <div className="lg:w-1/2 w-full flex flex-col items-center justify-center space-y-4">
                {/* Visual splits */}
                <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
                  {/* Healthy base */}
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/70 via-emerald-900/40 to-slate-950 flex flex-col justify-between p-6">
                    <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-wider uppercase w-max">Ecosystem: Healthy</span>
                    <div className="text-slate-200">
                      <span className="text-3xl block">🌲🌲🦆🐠</span>
                      <span className="text-xs text-emerald-400 mt-1 block">pH 6.5 - Balanced</span>
                    </div>
                  </div>

                  {/* Acid Overlay */}
                  <div 
                    className="absolute inset-y-0 right-0 bg-gradient-to-l from-rose-950/90 via-slate-950/95 to-slate-900 flex flex-col justify-between p-6 text-right border-l border-red-500/30"
                    style={{ width: `${100 - ecoSlider}%` }}
                  >
                    <span className="px-2.5 py-1 rounded bg-red-500/20 text-red-400 text-[10px] font-bold tracking-wider uppercase w-max ml-auto">Ecosystem: Damaged</span>
                    <div className="text-slate-400">
                      <span className="text-3xl block">🍂💀🪨🪱</span>
                      <span className="text-xs text-red-400 mt-1 block">pH 3.5 - Acidified</span>
                    </div>
                  </div>

                  {/* Slider bar indicator */}
                  <div 
                    className="absolute inset-y-0 w-1 bg-lime-400 cursor-ew-resize pointer-events-none"
                    style={{ left: `${ecoSlider}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-slate-950 border border-lime-400 flex items-center justify-center text-[10px]">↔️</div>
                  </div>
                </div>

                <div className="w-full space-y-2">
                  <label className="text-xs text-slate-500 font-mono block">Ecosystem Health Balance Slider</label>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={ecoSlider} 
                    onChange={(e) => setEcoSlider(parseInt(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-lime-400"
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 3: GLOBAL & REGIONAL REACH */}
        {activeTab === "reach" && (
          <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Text context column */}
              <div className="lg:col-span-6 space-y-6">
                <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-wider uppercase">Global Reach</span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white">Transboundary Threat</h2>
                <p className="text-slate-300 text-base leading-relaxed">
                  Acid rain is a serious global and regional environmental issue. Pollution can travel long distances through the air, meaning some acid rain in Canada comes from pollution created in the United States. Wind and weather systems push harmful gases across national borders.
                </p>

                {/* Details list */}
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800">
                    <h3 className="font-display font-semibold text-white mb-2 flex items-center gap-2">
                      🍁 Canadian Context
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Acid rain is a serious environmental issue in Canada, especially in areas like Ontario, Quebec, and Atlantic Canada. Pollution from factories, vehicles, and power plants releases SO₂ and NOₓ into the atmosphere, which later return to Earth as acid rain.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800">
                    <h3 className="font-display font-semibold text-white mb-2 flex items-center gap-2">
                      🌍 Global Perspective
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Acid rain affects many countries around the world, especially places with large amounts of industrial pollution and fossil fuel use. Countries such as China, India, the United States, and parts of Europe experience acid rain because of heavy emissions.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800">
                    <h3 className="font-display font-semibold text-white mb-2 flex items-center gap-2">
                      📉 Long-term Outlook
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Over time, acid rain can weaken ecosystems and reduce biodiversity around the planet. Forests may struggle to grow, lakes can lose fish populations, and soil quality may decrease, causing long-term damage.
                    </p>
                  </div>
                </div>
              </div>

              {/* Wind simulator column */}
              <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-slate-900/40 backdrop-blur-md border border-slate-800 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900/10 to-transparent pointer-events-none"></div>
                
                <div className="relative z-10 space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-display font-bold text-lg text-white">Atmospheric Wind & Border Simulator</h3>
                    <span className="text-[9px] tracking-widest font-mono uppercase text-slate-500">Transboundary Current</span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Simulate transboundary pollution. Select a wind speed below to observe how SO₂ and NOₓ emissions from USA industrial power corridors cross boundaries into Canadian forestry zones.
                  </p>

                  {/* Simulator chamber */}
                  <div className="relative h-60 bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden p-4 flex flex-col justify-between">
                    
                    {/* Streaks container */}
                    <div className="absolute inset-0 opacity-40 pointer-events-none overflow-hidden">
                      {windStreaks.map(streak => (
                        <div 
                          key={streak.id}
                          className="absolute left-0 height-[2px] bg-gradient-to-r from-transparent via-lime-400 to-transparent pointer-events-none"
                          style={{
                            top: `${streak.top}%`,
                            width: `${streak.width}px`,
                            height: "2px",
                            animationName: "windFlow",
                            animationPlayState: "running",
                            animationIterationCount: "infinite",
                            animationTimingFunction: "linear",
                            animationDelay: `${streak.delay}s`,
                            animationDuration: `${streak.duration}s`,
                            transform: `translateY(${streak.randY}px)`,
                          }}
                        />
                      ))}
                    </div>

                    {/* Borders */}
                    <div className="absolute inset-x-0 top-1/2 h-0.5 border-t border-dashed border-slate-700 flex items-center justify-between px-4 z-10 pointer-events-none">
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest bg-slate-950 px-2 py-0.5 rounded border border-slate-850">USA Industrial Core (Source)</span>
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest bg-slate-950 px-2 py-0.5 rounded border border-slate-850">Canada Border</span>
                    </div>

                    <div className="self-start relative z-10 flex flex-col items-center">
                      <div className="text-3xl animate-pulse">🏭🏭</div>
                      <span className="text-[9px] font-mono text-slate-400">Emissions Release</span>
                    </div>

                    <div className="self-end relative z-10 flex flex-col items-end">
                      <span className="text-[9px] font-mono text-slate-450">Canadian Forests Target</span>
                      <div className={`text-3xl transition-all duration-500 ${
                        windStrength === "none" ? "text-emerald-400" : windStrength === "moderate" ? "text-yellow-500" : "text-red-400"
                      }`}>
                        {windStrength === "none" ? "🌲🍁🌲" : windStrength === "moderate" ? "🍂🍁🌲" : "💀🪨💀"}
                      </div>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { key: "none", label: "🛑 Calm (No Wind)" },
                      { key: "moderate", label: "💨 Moderate Wind" },
                      { key: "gale", label: "🌪️ Gale Winds" }
                    ].map(opt => (
                      <button
                        key={opt.key}
                        onClick={() => setWindStrength(opt.key as any)}
                        className={`py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                          windStrength === opt.key 
                            ? "bg-slate-800 border-lime-400 text-lime-400" 
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Readout */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-500">Simulation Status:</span>
                    <span className={`font-bold ${
                      windStrength === "none" ? "text-emerald-400" : windStrength === "moderate" ? "text-yellow-500" : "text-red-500"
                    }`}>
                      {windStrength === "none" 
                        ? "Calm - Pollutants accumulate locally" 
                        : windStrength === "moderate" 
                        ? "Active - Pollutants traveling cross-border" 
                        : "Severe - Heavy acidic deposition into Canada"}
                    </span>
                  </div>

                </div>
              </div>

            </div>
          </section>
        )}

        {/* SECTION 4: HUMAN HEALTH & SOLUTIONS */}
        {activeTab === "solutions" && (
          <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto animate-fade-in">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <span className="px-3 py-1 rounded-full bg-lime-400/10 border border-lime-400/20 text-lime-400 text-xs font-semibold tracking-wider uppercase">Recovery</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white">Health Risks & Solutions</h2>
              <p className="text-slate-400 text-base leading-relaxed">
                Even though acid rain does not burn human skin directly, the atmospheric pollution that causes it presents severe respiratory threats to humanity.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Solutions Text */}
              <div className="lg:col-span-7 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-xl">🫁</div>
                    <h3 className="font-display font-bold text-white text-lg">Human Health Risks</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Sulfur dioxide (SO₂) and nitrogen oxides (NOₓ) pollute the air and can damage the respiratory system. Breathing polluted air may cause coughing, shortness of breath, and lung irritation, especially for vulnerable children and the elderly.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-xl">🏛️</div>
                    <h3 className="font-display font-bold text-white text-lg">Government Actions</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Governments are working to reduce the pollution that causes acid rain. Many countries have created laws that limit the amount of SO₂ and NOₓ released by factories, vehicles, and power plants. Cleaner fuels and better air filters also help.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-lime-400/10 border border-lime-400/20 flex items-center justify-center text-xl">☀️</div>
                    <h3 className="font-display font-bold text-white text-lg">Renewable Energy Focus</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      One of the best ways to reduce acid rain is by using renewable energy instead of burning fossil fuels. Renewable energy sources such as solar, wind, and hydroelectric power produce electricity without releasing large amounts of harmful gases.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-xl">⚡</div>
                    <h3 className="font-display font-bold text-white text-lg">Solar & EVs</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Solar panels capture sunlight to create electricity without releasing harmful gases. Electric vehicles and public transportation lower the amount of nitrogen oxides released into the air from gasoline and diesel engines.
                    </p>
                  </div>

                </div>
              </div>

              {/* Interactive Switcher */}
              <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-slate-900/40 backdrop-blur-md border border-slate-800 space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-display font-bold text-lg text-white">Ecosystem Energy Toggler</h3>
                  <span className="text-[9px] tracking-widest font-mono uppercase text-slate-500">Infrastructure Switch</span>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  Toggle between fossil fuel dependency and clean energy infrastructure to observe the visual environmental transition.
                </p>

                {/* Sky chamber */}
                <div className={`relative h-64 rounded-2xl overflow-hidden border transition-all duration-1000 p-6 flex flex-col justify-between ${
                  energySource === "fossil" 
                    ? "border-red-950/80 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950" 
                    : "border-emerald-950/80 bg-gradient-to-b from-slate-900 via-emerald-950/15 to-emerald-900/10"
                }`}>
                  
                  {/* Sky particles overlay */}
                  <div className="absolute inset-0 pointer-events-none opacity-60 overflow-hidden">
                    {skyParticles.map(p => (
                      p.type === "smoke" ? (
                        <div
                          key={p.id}
                          className="absolute bottom-[-20px] rounded-full pointer-events-none bg-slate-700/25 blur-xl animate-smoke-rise"
                          style={{
                            width: `${p.size}px`,
                            height: `${p.size}px`,
                            left: `${p.left}%`,
                            animationDelay: `${p.delay}s`,
                            animationDuration: `${p.duration}s`,
                            transform: `translateX(${p.randX}px)`,
                            animationName: "smokeRise",
                            animationIterationCount: "infinite",
                            animationTimingFunction: "ease-out"
                          }}
                        />
                      ) : (
                        <div
                          key={p.id}
                          className="absolute bottom-[-20px] pointer-events-none text-emerald-400/40 select-none animate-leaf-float text-sm"
                          style={{
                            left: `${p.left}%`,
                            animationDelay: `${p.delay}s`,
                            animationDuration: `${p.duration}s`,
                            transform: `translateX(${p.randX}px)`,
                            animationName: "leafFloat",
                            animationIterationCount: "infinite",
                            animationTimingFunction: "linear"
                          }}
                        >
                          🍃
                        </div>
                      )
                    ))}
                  </div>

                  <div className="relative z-10 flex justify-between items-start">
                    <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                      energySource === "fossil" 
                        ? "bg-red-950/85 border border-red-500/25 text-red-400" 
                        : "bg-emerald-950/85 border border-emerald-500/25 text-emerald-400"
                    }`}>
                      {energySource === "fossil" ? "Acid Precipitation" : "Normal Precipitation"}
                    </span>
                    <span className="text-2xl animate-bounce">
                      {energySource === "fossil" ? "🌧️⛈️" : "🌦️"}
                    </span>
                  </div>

                  <div className="relative z-10 text-center py-4">
                    <span className={`text-6xl block transition-all duration-700 select-none ${
                      energySource === "fossil" ? "animate-pulse" : "hover:rotate-45"
                    }`}>
                      {energySource === "fossil" ? "🌫️💨" : "☀️🪁"}
                    </span>
                  </div>

                  <div className="relative z-10 flex justify-between items-end">
                    <div className="text-left">
                      <span className="text-[10px] block font-mono text-slate-400 uppercase">Power Source:</span>
                      <span className="font-semibold text-xs text-white">
                        {energySource === "fossil" ? "Coal & Petrol Vehicles" : "Solar, Wind & EVs"}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] block font-mono text-slate-400 uppercase">Rain pH:</span>
                      <span className={`font-bold text-sm ${energySource === "fossil" ? "text-red-400" : "text-emerald-400"}`}>
                        {energySource === "fossil" ? "pH 3.8 (Highly Acidic)" : "pH 5.6 (Normal Rain)"}
                      </span>
                    </div>
                  </div>

                </div>

                {/* Buttons */}
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setEnergySource("fossil")}
                    className={`py-3 rounded-2xl border transition-all text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 ${
                      energySource === "fossil" 
                        ? "border-red-500/40 bg-red-950/20 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.15)]" 
                        : "border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-400"
                    }`}
                  >
                    <span>🏭</span> Fossil Fuels
                  </button>
                  <button
                    onClick={() => setEnergySource("clean")}
                    className={`py-3 rounded-2xl border transition-all text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 ${
                      energySource === "clean" 
                        ? "border-emerald-500/40 bg-emerald-950/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]" 
                        : "border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-400"
                    }`}
                  >
                    <span>☀️</span> Renewable Energy
                  </button>
                </div>
              </div>

            </div>
          </section>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="font-display font-medium text-slate-400 text-sm tracking-wide">
            Acid Rain Interactive Portal &copy; 2026. Built with Next.js & Tailwind CSS.
          </p>
          <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
            An educational project exploring atmospheric pollution, its transboundary impact on forests and waterways, and paths toward healing our biosphere using modern clean energy technologies.
          </p>
        </div>
      </footer>

      {/* Custom Global Animation Injector for Keyframes */}
      <style jsx global>{`
        @keyframes floatUp {
          0% {
            transform: translateY(120%) translateX(0) scale(0.8);
            opacity: 0;
          }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          100% {
            transform: translateY(-20%) translateX(var(--random-x, 20px)) scale(1.1);
            opacity: 0;
          }
        }
        @keyframes windFlow {
          0% {
            transform: translateX(-100%) translateY(0);
            opacity: 0;
          }
          10% { opacity: 0.5; }
          90% { opacity: 0.5; }
          100% {
            transform: translateX(600px) translateY(20px);
            opacity: 0;
          }
        }
        @keyframes smokeRise {
          0% {
            transform: translateY(100px) translateX(0) scale(1);
            opacity: 0;
          }
          20% { opacity: 0.35; }
          100% {
            transform: translateY(-200px) translateX(30px) scale(2.5);
            opacity: 0;
          }
        }
        @keyframes leafFloat {
          0% {
            transform: translateY(200px) rotate(0deg) translateX(0);
            opacity: 0;
          }
          20% { opacity: 0.5; }
          100% {
            transform: translateY(-100px) rotate(360deg) translateX(-30px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

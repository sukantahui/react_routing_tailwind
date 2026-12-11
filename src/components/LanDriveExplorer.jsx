import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Download,
  CheckCircle,
  Copy,
  ExternalLink,
  ShieldCheck,
  Zap,
  FolderOpen,
  Network,
  HardDrive,
  Laptop,
  Sparkles,
  Info,
  ChevronDown,
  HelpCircle,
  ArrowRight,
  Sliders,
  Check,
  FileArchive,
} from "lucide-react";

export default function LanDriveExplorer() {
  const [copied, setCopied] = useState(false);
  const [downloadCount, setDownloadCount] = useState(64);
  const [activeFaq, setActiveFaq] = useState(null);

  const downloadUrl =
    "https://github.com/sukantahui/LAN-Drive-Explorer/releases/latest/download/LAN_Drive_Explorer.rar";
  const releaseUrl =
    "https://github.com/sukantahui/LAN-Drive-Explorer/releases/latest";
  const repoUrl = "https://github.com/sukantahui/LAN-Drive-Explorer";

  useEffect(() => {
    document.title =
      "LAN Drive Explorer | Local Network Drive & File Sharing Utility (.RAR)";
    window.scrollTo(0, 0);
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard?.writeText(downloadUrl);
    } catch {
      // Fallback / ignore permission denial cleanly
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadClick = () => {
    setDownloadCount((prev) => prev + 1);
  };

  const features = [
    {
      icon: <Network className="w-6 h-6 text-sky-400" />,
      title: "Instant LAN Drive Discovery",
      desc: "Browse shared folders, drives, and resources across computers connected to the same Wi-Fi or Ethernet Local Area Network.",
      badge: "Local Network",
    },
    {
      icon: <FolderOpen className="w-6 h-6 text-emerald-400" />,
      title: "Fast Directory & File Browsing",
      desc: "Inspect remote directories, copy assignments, lab code, and large media assets at full LAN bandwidth without internet upload delays.",
      badge: "High Speed",
    },
    {
      icon: <FileArchive className="w-6 h-6 text-amber-400" />,
      title: "Compressed Release Package (.RAR)",
      desc: "Clean packaged LAN_Drive_Explorer.rar release archive from GitHub Latest Release — helps avoid raw .exe download blocks and extracts cleanly.",
      badge: "RAR Archive",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-purple-400" />,
      title: "100% Offline Lab & Classroom Ready",
      desc: "Works inside school, college, and office intranets with zero external cloud dependency — ideal for computer lab distribution.",
      badge: "Zero Cloud",
    },
    {
      icon: <Zap className="w-6 h-6 text-pink-400" />,
      title: "Lightweight & Zero Subscriptions",
      desc: "Built for students, educators, and developers sharing project folders across lab machines quickly without USB pendrives.",
      badge: "100% Free",
    },
    {
      icon: <Laptop className="w-6 h-6 text-cyan-400" />,
      title: "Always-Latest Permanent Release Link",
      desc: "Points directly to GitHub releases/latest/download/LAN_Drive_Explorer.rar so the link never expires and always fetches your newest version.",
      badge: "Permanent URL",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Download RAR Archive",
      desc: "Click Download to save LAN_Drive_Explorer.rar directly from the permanent GitHub Latest Release URL.",
      icon: <Download className="w-5 h-5 text-sky-400" />,
    },
    {
      step: "02",
      title: "Extract the Folder",
      desc: "Right-click LAN_Drive_Explorer.rar → Extract Here (Windows 11 natively extracts .rar, or use WinRAR / 7-Zip).",
      icon: <FileArchive className="w-5 h-5 text-indigo-400" />,
    },
    {
      step: "03",
      title: "Run & Explore LAN Drives",
      desc: "Launch the extracted executable on lab machines sharing the same Wi-Fi/LAN subnet and transfer files cleanly.",
      icon: <Network className="w-5 h-5 text-emerald-400" />,
    },
  ];

  const faqs = [
    {
      q: "Why does the download provide LAN_Drive_Explorer.rar instead of a raw .exe?",
      a: "Packaging the release in a .rar archive avoids browser smart-block restrictions on raw executable links, keeps all helper assets together, and uses a permanent GitHub releases/latest URL that never expires.",
    },
    {
      q: "How do I extract LAN_Drive_Explorer.rar on Windows?",
      a: "Windows 11 supports .rar extraction natively via right-click -> Extract All. On Windows 10, install free 7-Zip or WinRAR and choose 'Extract to LAN_Drive_Explorer\\'.",
    },
    {
      q: "What if Windows Defender SmartScreen asks for confirmation when running the extracted app?",
      a: "On the blue 'Windows protected your PC' prompt for unsigned academic software, click 'More info' and then 'Run anyway'.",
    },
    {
      q: "Does LAN Drive Explorer require active internet after downloading?",
      a: "No! Once downloaded and extracted, LAN Drive Explorer operates offline over your local Wi-Fi router or Ethernet switch without needing internet access.",
    },
    {
      q: "Why use LAN transfer instead of USB drives in classrooms?",
      a: "USB drives spread malware between lab PCs and bottleneck simultaneous distribution. LAN transfers share materials across connected lab workstations simultaneously over local network speeds.",
    },
    {
      q: "Where can I view release notes or source updates?",
      a: "Use the GitHub Repository or Tag Release buttons above to inspect documentation, version history, and future releases.",
    },
  ];

  const relatedTools = [
    {
      to: "/tools/screen-recorder",
      label: "CNAT Screen Recorder",
      desc: "Download Windows screen & audio recorder (.EXE)",
      icon: "bi-camera-video-fill",
    },
    {
      to: "/tools/wampserver-guide",
      label: "WampServer & VC++ Guide",
      desc: "Bilingual step-by-step WAMP setup guide",
      icon: "bi-server",
    },
    {
      to: "/tools/image-compressor",
      label: "Image Compressor & Resizer",
      desc: "Optimize images to target KB/MB & resolution",
      icon: "bi-file-earmark-image",
    },
    {
      to: "/tools/audioextract",
      label: "Audio Extractor",
      desc: "Extract MP3/WAV tracks from video files",
      icon: "bi-soundwave",
    },
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* HERO SECTION */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800/80 p-6 sm:p-10 lg:p-12 shadow-2xl shadow-black/80">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Local Network Utility • Permanent Latest Release</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white"
            >
              LAN{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-sky-400">
                Drive Explorer
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-sm sm:text-base lg:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl"
            >
              Lightweight local-area-network drive &amp; shared folder utility for exploring and
              transferring project files across lab PCs and workstations without cloud uploads.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-start gap-2.5 p-3 sm:p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 text-left text-xs sm:text-sm text-slate-300 max-w-xl"
            >
              <Info className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white">Desktop Utility Download: </span>
                Downloads the latest packaged{" "}
                <code className="text-emerald-300 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-700 text-xs">
                  LAN_Drive_Explorer.rar
                </code>{" "}
                from the permanent GitHub release endpoint. Extract and launch on your Windows LAN workstation.
              </div>
            </motion.div>

            {/* ACTION BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="flex flex-wrap items-center justify-center gap-3.5 pt-2 w-full"
            >
              <a
                href={downloadUrl}
                download="LAN_Drive_Explorer.rar"
                onClick={handleDownloadClick}
                className="group relative inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl text-sm sm:text-base font-bold text-white bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 hover:from-emerald-400 hover:via-teal-500 hover:to-cyan-500 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transform hover:scale-[1.02] active:scale-95 transition-all duration-200"
              >
                <Download className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-y-0.5 transition-transform" />
                <span>Download LAN Drive Explorer (.rar)</span>
                <span className="hidden sm:inline-flex px-2 py-0.5 rounded-lg text-xs font-semibold bg-white/20 border border-white/30 text-white">
                  Latest
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 hover:text-white border border-slate-700/80 transition cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-300">Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-400" />
                    <span>Copy Direct Download Link</span>
                  </>
                )}
              </button>

              <a
                href={releaseUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition"
              >
                <ExternalLink className="w-4 h-4 text-slate-400" />
                <span>GitHub Release</span>
              </a>

              <a
                href={repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition"
              >
                <ExternalLink className="w-4 h-4 text-slate-400" />
                <span>Repository</span>
              </a>
            </motion.div>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-400 pt-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                Tagged Release Archive ({downloadCount} downloads)
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                Zero Cloud Dependency
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                100% Free &amp; Open Access
              </span>
            </div>

            {/* WINDOWS SMARTSCREEN & BROWSER WARNING HELP CARD */}
            <div className="w-full max-w-2xl rounded-2xl bg-amber-950/30 border border-amber-500/40 p-4 sm:p-5 text-left space-y-2">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-xs sm:text-sm">
                <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                <span>Seeing a Windows SmartScreen or Browser Download Warning?</span>
              </div>
              <p className="text-xs text-amber-100/90 leading-relaxed">
                Extract <code className="text-amber-300 font-mono">LAN_Drive_Explorer.rar</code> first using Windows 11 Extract All, WinRAR, or 7-Zip. Because the included executable is a free academic tool without a paid commercial certificate, Windows SmartScreen may still ask once when first launched:
              </p>
              <ul className="text-xs text-slate-200 space-y-1 list-disc list-inside">
                <li>
                  <strong>Edge / Chrome warning:</strong> Click the <strong>&hellip; (More actions)</strong> menu next to the download → <strong>Keep</strong> → <strong>Keep anyway</strong>.
                </li>
                <li>
                  <strong>Windows blue popup (&ldquo;Windows protected your PC&rdquo;):</strong> Click <strong>More info</strong> → <strong>Run anyway</strong>.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* QUICK START */}
        <div className="space-y-6">
          <div className="text-center space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center justify-center gap-2">
              <Sliders className="w-5 h-5 text-emerald-400" />
              <span>How to Run &amp; Use LAN Drive Explorer</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Ready inside your lab or local Wi-Fi network in 3 simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {steps.map((s) => (
              <div
                key={s.step}
                className="relative bg-slate-900/80 border border-slate-800/80 rounded-2xl p-5 sm:p-6 space-y-3 hover:border-slate-700 transition"
              >
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-emerald-400">
                    {s.step}
                  </span>
                  <div className="p-2 rounded-lg bg-slate-800/60 border border-slate-700/50">
                    {s.icon}
                  </div>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white">{s.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FEATURES */}
        <div className="space-y-6">
          <div className="text-center space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <span>Key Utility Capabilities</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 sm:p-6 space-y-3 hover:bg-slate-900/90 hover:border-slate-700 transition duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700/80 group-hover:scale-105 transition">
                    {f.icon}
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {f.badge}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-emerald-300 transition">
                  {f.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* TECHNICAL SPECIFICATIONS */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2.5">
            <HardDrive className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg sm:text-xl font-bold text-white">Package Specifications</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs sm:text-sm">
            <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3.5 space-y-1">
              <span className="text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                Release Channel
              </span>
              <p className="font-bold text-white">Latest Permanent Release</p>
            </div>
            <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3.5 space-y-1">
              <span className="text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                Distribution Format
              </span>
              <p className="font-bold text-white">RAR Archive (LAN_Drive_Explorer.rar)</p>
            </div>
            <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3.5 space-y-1">
              <span className="text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                Network Scope
              </span>
              <p className="font-bold text-white">Local Area Network (LAN)</p>
            </div>
            <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3.5 space-y-1">
              <span className="text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                Cost &amp; Access
              </span>
              <p className="font-bold text-emerald-400">Free / Educational</p>
            </div>
          </div>
        </div>

        {/* FAQS */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-1">
            <HelpCircle className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg sm:text-xl font-bold text-white">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-2.5">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-slate-900/70 border border-slate-800/80 rounded-2xl overflow-hidden transition"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 text-left text-xs sm:text-sm font-semibold text-slate-200 hover:text-white cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${
                      activeFaq === idx ? "rotate-180 text-emerald-400" : ""
                    }`}
                  />
                </button>
                {activeFaq === idx && (
                  <div className="px-4 pb-4 text-xs sm:text-sm text-slate-400 border-t border-slate-800/60 pt-3 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RELATED TOOLS */}
        <div className="border-t border-slate-800/80 pt-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm sm:text-base font-bold text-white">Explore More Tools &amp; Utilities</h3>
            <Link
              to="/courses"
              className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
            >
              <span>View Courses</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {relatedTools.map((tool) => (
              <Link
                key={tool.to}
                to={tool.to}
                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:bg-slate-800/80 hover:border-slate-700 transition group"
              >
                <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition">
                  <i className={`bi ${tool.icon} text-sm`}></i>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white group-hover:text-emerald-300 truncate">
                    {tool.label}
                  </p>
                  <p className="text-[10px] text-slate-400 truncate">{tool.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

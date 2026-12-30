// src/components/study/quantitative-analysis/QuantitativeAnalysisRoadmap.jsx

import React, { useState, useEffect, useMemo, useCallback, Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import StudyTrackSeo from "../../seo/StudyTrackSeo";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  Code2,
  ShieldCheck,
  Sparkles,
  Clock,
  CheckCircle2,
  Circle,
  Bookmark,
  BookmarkCheck,
  Copy,
  Check,
  Search,
  X,
  BookOpen,
  GraduationCap,
  Award,
  BookMarked,
  FileText,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  TrendingUp,
  Flame,
  ArrowRight,
  RotateCcw,
  Lock,
  Unlock,
  Linkedin,
  Twitter,
  Globe,
  Github,
  Mail,
  Phone,
  MessageSquare,
  Compass,
  ListOrdered,
  ExternalLink,
  Zap
} from "lucide-react";
import TeacherProfileCard, { defaultTeacher } from "./common/TeacherProfileCard";

const TopicBengaliExplanationModal = lazy(() => import("../../common/TopicBengaliExplanationModal"));
const ExcelTeachingWorkbench = lazy(() => import("./excel/ExcelTeachingWorkbench"));

// Subtle, refined segment themes (calm, low-glare & soothing)
const SEGMENT_THEMES = [
  {
    name: "sky",
    badge: "bg-sky-950/50 text-sky-300 border-sky-700/40",
    accent: "text-sky-300",
    border: "border-slate-800/60 hover:border-sky-700/45",
    leftBar: "border-l-sky-400/60",
    dot: "bg-sky-400",
    bar: "from-sky-400/80 to-cyan-400/80",
  },
  {
    name: "teal",
    badge: "bg-teal-950/50 text-teal-300 border-teal-700/40",
    accent: "text-teal-300",
    border: "border-slate-800/60 hover:border-teal-700/45",
    leftBar: "border-l-teal-400/60",
    dot: "bg-teal-400",
    bar: "from-teal-400/80 to-emerald-400/80",
  },
  {
    name: "indigo",
    badge: "bg-indigo-950/50 text-indigo-300 border-indigo-700/40",
    accent: "text-indigo-300",
    border: "border-slate-800/60 hover:border-indigo-700/45",
    leftBar: "border-l-indigo-400/60",
    dot: "bg-indigo-400",
    bar: "from-indigo-400/80 to-sky-400/80",
  },
  {
    name: "amber",
    badge: "bg-amber-950/45 text-amber-300 border-amber-700/40",
    accent: "text-amber-300",
    border: "border-slate-800/60 hover:border-amber-700/45",
    leftBar: "border-l-amber-400/60",
    dot: "bg-amber-400",
    bar: "from-amber-400/80 to-orange-300/80",
  },
  {
    name: "violet",
    badge: "bg-violet-950/45 text-violet-300 border-violet-700/40",
    accent: "text-violet-300",
    border: "border-slate-800/60 hover:border-violet-700/45",
    leftBar: "border-l-violet-400/60",
    dot: "bg-violet-400",
    bar: "from-violet-400/80 to-indigo-400/80",
  },
];

function formatSegmentChipLabel(rawTitle = "") {
  const clean = String(rawTitle).replace(/–/g, "-");
  const dashIdx = clean.indexOf(" - ");
  if (dashIdx === -1) return clean.slice(0, 28);
  const rawPrefix = clean.slice(0, dashIdx).trim();
  const shortPrefix = rawPrefix
    .replace(/^Special Segment/i, "Special")
    .replace(/^Segment\s+/i, "Seg ");
  let rest = clean.slice(dashIdx + 3).trim();
  rest = rest.replace(/^Master Class:\s*/i, "").split(/[:]/)[0].trim();
  if (rest.length > 22) rest = `${rest.slice(0, 20).trim()}…`;
  return `${shortPrefix} · ${rest}`;
}

// Helper to highlight matching search words in titles & topics
function HighlightedText({ text, search }) {
  if (!search || !search.trim() || !text) return <span>{text}</span>;
  const terms = search.trim().split(/\s+/).filter(Boolean).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (terms.length === 0) return <span>{text}</span>;
  const regex = new RegExp(`(${terms.join('|')})`, 'gi');
  const parts = String(text).split(regex);

  return (
    <span>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className="bg-amber-400/30 text-amber-200 px-0.5 rounded font-semibold">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
}

export default function StudyRoadmap({ roadmapData, subjectKey }) {
  // ==========================================================
  // State
  // ==========================================================
  const [search, setSearch] = useState("");
  const [selectedSegment, setSelectedSegment] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all' | 'completed' | 'incomplete' | 'bookmarked'
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'timeline'
  const [activeTabModal, setActiveTabModal] = useState(null); // 'outcomes' | 'books' | 'prereq' | null
  const [expandedTopics, setExpandedTopics] = useState({});
  const [copiedSlug, setCopiedSlug] = useState(null);
  const searchSectionRef = React.useRef(null);
  const searchInputRef = React.useRef(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [lastVisited, setLastVisited] = useState(null);
  const [authVersion, setAuthVersion] = useState(0);
  const [bengaliModalData, setBengaliModalData] = useState(null); // { topicIndex, topicTitle, moduleTitle, moduleSlug, subjectKey }
  const isBengaliEnabled = !(
    roadmapData?.disableBengali ||
    ["icse-java-x", "isc-12", "cbse-class-12-computer-science-083"].includes((roadmapData?.folder || subjectKey || "").toLowerCase())
  );

  // Authentication & Role Check Helpers
  const isLoggedIn = useCallback(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");
    return !!(token && user);
  }, [authVersion]);

  const getUser = useCallback(() => {
    const rawUser = localStorage.getItem("user");
    if (!rawUser) return null;
    try {
      return typeof rawUser === "string" ? JSON.parse(rawUser) : rawUser;
    } catch {
      return null;
    }
  }, [authVersion]);

  const getUserRole = useCallback(() => {
    const user = getUser();
    return (
      user?.role ||
      user?.userTypeName ||
      user?.userType?.userTypeName ||
      user?.user_type_name ||
      user?.user_type ||
      user?.roleName ||
      ""
    ).trim().toLowerCase();
  }, [getUser]);

  const isTeacherOrAdmin = useCallback(() => {
    if (!isLoggedIn()) return false;
    const role = getUserRole();
    const allowed = ["admin", "teacher", "developer", "owner", "manager", "faculty", "instructor"];
    return allowed.includes(role);
  }, [isLoggedIn, getUserRole]);

  // Segment Visibility & Role Authorization Check
  const isSegmentAuthorized = useCallback((segment) => {
    if (!segment) return false;
    const vis = (segment.visibility || "").toLowerCase();
    const allowedRoles = segment.allowedRoles;
    const segId = (segment.segmentId || "").toLowerCase();

    // Explicit admin-only / admin-teacher visibility, or 006 segment convention
    const isAdminOnly =
      vis === "admin" ||
      vis === "admin-only" ||
      vis === "admin_only";

    const isIt802Track = (roadmapData?.folder || "").toLowerCase() === "information-technology-802";
    const isAdminTeacherRequired =
      isAdminOnly ||
      vis === "admin-teacher" ||
      vis === "admin_teacher" ||
      vis === "teacher-admin" ||
      vis === "teacher_admin" ||
      vis === "admin,teacher" ||
      (Array.isArray(allowedRoles) && allowedRoles.length > 0) ||
      (isIt802Track && (
        segId.startsWith("segment-6") ||
        segId.includes("006") ||
        (segment.modules || []).some(m => (m.slug || "").startsWith("006_"))
      )) ||
      (segment.modules || []).some(m => {
        const mv = (m.visibility || "").toLowerCase();
        return mv === "admin-teacher" || mv === "admin";
      });

    if (isAdminTeacherRequired) {
      if (!isLoggedIn()) return false;
      const userRole = getUserRole();
      if (Array.isArray(allowedRoles) && allowedRoles.length > 0) {
        return allowedRoles.some(r => r.trim().toLowerCase() === userRole);
      }
      if (isAdminOnly) {
        return ["admin", "administrator", "superadmin", "super admin", "owner", "developer"].includes(userRole);
      }
      return isTeacherOrAdmin();
    }

    if (vis === "loggedin" || segment.requiresAuth) {
      return isLoggedIn();
    }

    return true;
  }, [isLoggedIn, getUserRole, isTeacherOrAdmin]);

  // Module Visibility & Role Authorization Check
  const isModuleAuthorized = useCallback((module, parentSegment = null) => {
    if (!module) return false;
    const vis = (module.visibility || "").toLowerCase();
    const allowedRoles = module.allowedRoles || parentSegment?.allowedRoles;
    const slug = (module.slug || "").toLowerCase();

    const isAdminOnly =
      vis === "admin" ||
      vis === "admin-only" ||
      vis === "admin_only";

    const isIt802Track = (roadmapData?.folder || "").toLowerCase() === "information-technology-802";
    const isAdminTeacherRequired =
      isAdminOnly ||
      vis === "admin-teacher" ||
      vis === "admin_teacher" ||
      vis === "teacher-admin" ||
      vis === "teacher_admin" ||
      vis === "admin,teacher" ||
      (Array.isArray(module.allowedRoles) && module.allowedRoles.length > 0) ||
      (isIt802Track && slug.startsWith("006_")) ||
      (parentSegment && !isSegmentAuthorized(parentSegment));

    if (isAdminTeacherRequired) {
      if (!isLoggedIn()) return false;
      const userRole = getUserRole();
      if (Array.isArray(allowedRoles) && allowedRoles.length > 0) {
        return allowedRoles.some(r => r.trim().toLowerCase() === userRole);
      }
      if (isAdminOnly) {
        return ["admin", "administrator", "superadmin", "super admin", "owner", "developer"].includes(userRole);
      }
      return isTeacherOrAdmin();
    }

    if (vis === "loggedin" || module.requiresAuth) {
      return isLoggedIn();
    }

    return true;
  }, [isLoggedIn, getUserRole, isTeacherOrAdmin, isSegmentAuthorized]);

  const isModuleVisible = useCallback((module) => {
    return isModuleAuthorized(module);
  }, [isModuleAuthorized]);

  // Storage Keys — unique per subject/course
  const storageSubject = subjectKey || roadmapData?.folder || roadmapData?.subjectCode || "study";
  const COMPLETED_KEY_PREFIX = `${storageSubject}-module-completed::`;
  const BOOKMARKED_KEY_PREFIX = `${storageSubject}-module-bookmarked::`;
  const LAST_VISITED_KEY = `${storageSubject}-last-visited-module`;

  // Helper to determine the active segment ID from lastVisited or storage
  const resolveActiveSegmentId = useCallback((visitedData) => {
    const validSegments = (roadmapData?.segments || []).filter(isSegmentAuthorized);
    if (visitedData?.segmentId) {
      const exists = validSegments.some(s => s.segmentId === visitedData.segmentId);
      if (exists) return visitedData.segmentId;
    }
    if (visitedData?.slug || visitedData?.moduleId) {
      for (const seg of validSegments) {
        if (seg.modules?.some(m => m.slug === visitedData.slug || m.moduleId === visitedData.moduleId)) {
          return seg.segmentId;
        }
      }
    }
    return validSegments[0]?.segmentId || null;
  }, [roadmapData, isSegmentAuthorized]);

  // Initial active segment (defaults to last visited or first segment)
  const [activeSegmentId, setActiveSegmentId] = useState(() => {
    try {
      const stored = localStorage.getItem(LAST_VISITED_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return resolveActiveSegmentId(parsed);
      }
    } catch {
      // ignore
    }
    const validSegments = (roadmapData?.segments || []).filter(isSegmentAuthorized);
    return validSegments[0]?.segmentId || null;
  });

  // Track expanded state per segment: only current/last visited is open initially; others minimized
  const [expandedSegments, setExpandedSegments] = useState(() => {
    let initId = null;
    try {
      const stored = localStorage.getItem(LAST_VISITED_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        initId = resolveActiveSegmentId(parsed);
      }
    } catch {
      // ignore
    }
    const validSegments = (roadmapData?.segments || []).filter(isSegmentAuthorized);
    if (!initId) {
      initId = validSegments[0]?.segmentId;
    }
    const map = {};
    validSegments.forEach(seg => {
      map[seg.segmentId] = seg.segmentId === initId;
    });
    return map;
  });

  // Segment accordion controls (expanding one minimizes all others)
  const toggleSegment = (segmentId) => {
    setExpandedSegments(prev => {
      const isCurrentlyExpanded = !!prev[segmentId];
      if (isCurrentlyExpanded) {
        return { ...prev, [segmentId]: false };
      } else {
        setActiveSegmentId(segmentId);
        const map = {};
        const validSegments = (roadmapData?.segments || []).filter(isSegmentAuthorized);
        validSegments.forEach(seg => {
          map[seg.segmentId] = seg.segmentId === segmentId;
        });
        return map;
      }
    });
  };

  const expandOnlySegment = (segmentId) => {
    setActiveSegmentId(segmentId);
    setExpandedSegments(() => {
      const map = {};
      const validSegments = (roadmapData?.segments || []).filter(isSegmentAuthorized);
      validSegments.forEach(seg => {
        map[seg.segmentId] = seg.segmentId === segmentId;
      });
      return map;
    });
  };

  const expandAllSegments = () => {
    const map = {};
    const validSegments = (roadmapData?.segments || []).filter(isSegmentAuthorized);
    validSegments.forEach(seg => {
      map[seg.segmentId] = true;
    });
    setExpandedSegments(map);
  };

  const collapseAllSegments = () => {
    const map = {};
    const validSegments = (roadmapData?.segments || []).filter(isSegmentAuthorized);
    validSegments.forEach(seg => {
      map[seg.segmentId] = false;
    });
    setExpandedSegments(map);
  };

  // Keyboard shortcut ('/' or Ctrl+K) to jump straight to the Find bar
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      const isTyping = tag === "input" || tag === "textarea" || tag === "select" || e.target?.isContentEditable;
      if ((e.key === "/" && !isTyping) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        searchSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => searchInputRef.current?.focus(), 120);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const focusAndFind = useCallback((presetTerm) => {
    if (typeof presetTerm === "string") {
      setSearch(presetTerm);
    }
    searchSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => searchInputRef.current?.focus(), 120);
  }, []);

  if (!roadmapData) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <h1 className="text-xl font-bold mb-2">Course data not provided</h1>
          <p className="text-sm text-slate-400">StudyRoadmap requires a roadmapData object.</p>
        </div>
      </div>
    );
  }

  // ==========================================================
  // Auth & Storage Listeners
  // ==========================================================
  useEffect(() => {
    const handleAuthChange = () => {
      setAuthVersion(v => v + 1);
      try {
        const stored = localStorage.getItem(LAST_VISITED_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          setLastVisited(parsed);
          const resolvedId = resolveActiveSegmentId(parsed);
          if (resolvedId) {
            setActiveSegmentId(resolvedId);
          }
        }
      } catch {
        // ignore
      }
    };
    window.addEventListener("storage", handleAuthChange);
    window.addEventListener("authChange", handleAuthChange);
    document.addEventListener("visibilitychange", handleAuthChange);

    // Retrieve last visited on mount and auto-open active segment
    try {
      const stored = localStorage.getItem(LAST_VISITED_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setLastVisited(parsed);
        const resolvedId = resolveActiveSegmentId(parsed);
        if (resolvedId) {
          setActiveSegmentId(resolvedId);
          // Keep only current segment open, minimize others
          setExpandedSegments({ [resolvedId]: true });
        }
      }
    } catch {
      // ignore
    }

    return () => {
      window.removeEventListener("storage", handleAuthChange);
      window.removeEventListener("authChange", handleAuthChange);
      document.removeEventListener("visibilitychange", handleAuthChange);
    };
  }, [roadmapData, LAST_VISITED_KEY, resolveActiveSegmentId]);

  // Re-sync active and expanded segments whenever subjectKey or roadmapData changes
  useEffect(() => {
    setSearch("");
    setSelectedSegment("all");
    setDifficultyFilter("all");
    setStatusFilter("all");
    setExpandedTopics({});

    let initId = null;
    try {
      const stored = localStorage.getItem(LAST_VISITED_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setLastVisited(parsed);
        initId = resolveActiveSegmentId(parsed);
      } else {
        setLastVisited(null);
      }
    } catch {
      setLastVisited(null);
    }

    if (!initId) {
      initId = roadmapData?.segments?.[0]?.segmentId || null;
    }

    setActiveSegmentId(initId);

    const map = {};
    (roadmapData?.segments || []).forEach(seg => {
      map[seg.segmentId] = seg.segmentId === initId;
    });
    setExpandedSegments(map);
  }, [storageSubject, roadmapData, LAST_VISITED_KEY, resolveActiveSegmentId]);
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  // Module completion helpers
  const isCompleted = useCallback((moduleId) => {
    return localStorage.getItem(`${COMPLETED_KEY_PREFIX}${moduleId}`) === "true";
  }, [COMPLETED_KEY_PREFIX]);

  const toggleCompleted = (moduleId, title) => {
    const current = isCompleted(moduleId);
    const nextVal = !current;
    localStorage.setItem(`${COMPLETED_KEY_PREFIX}${moduleId}`, nextVal.toString());
    setAuthVersion(v => v + 1);
    showToast(nextVal ? `Completed: "${title}"` : `Marked incomplete: "${title}"`);
  };

  // Bookmark helpers
  const isBookmarked = useCallback((moduleId) => {
    return localStorage.getItem(`${BOOKMARKED_KEY_PREFIX}${moduleId}`) === "true";
  }, [BOOKMARKED_KEY_PREFIX]);

  const toggleBookmark = (moduleId, title) => {
    const current = isBookmarked(moduleId);
    const nextVal = !current;
    localStorage.setItem(`${BOOKMARKED_KEY_PREFIX}${moduleId}`, nextVal.toString());
    setAuthVersion(v => v + 1);
    showToast(nextVal ? `Bookmarked "${title}"` : `Removed bookmark from "${title}"`);
  };

  // Record last visited module & segment
  const recordVisit = (module, segmentId, segmentTitle) => {
    const data = {
      slug: module.slug,
      title: module.title,
      moduleId: module.moduleId,
      segmentId: segmentId || "",
      segmentTitle: segmentTitle || "",
      timestamp: new Date().toISOString()
    };
    try {
      localStorage.setItem(LAST_VISITED_KEY, JSON.stringify(data));
      setLastVisited(data);
      if (segmentId) {
        setActiveSegmentId(segmentId);
      }
    } catch {
      // ignore
    }
  };

  // Copy Direct Link
  const copyDirectLink = (slug, title) => {
    const directURL = `${window.location.origin}/${roadmapData.folder}/module/${slug}`;
    navigator.clipboard.writeText(directURL);
    setCopiedSlug(slug);
    showToast(`Link copied for: "${title}"`);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  // Toggle topic list expansion (expanding one minimizes others)
  const toggleTopicExpand = (moduleId) => {
    setExpandedTopics(prev => {
      const isCurrentlyExpanded = !!prev[moduleId];
      if (isCurrentlyExpanded) {
        return { ...prev, [moduleId]: false };
      } else {
        return { [moduleId]: true };
      }
    });
  };

  // ==========================================================
  // Compute Stats & Filtered Modules for Authorized Segments
  // ==========================================================
  const visibleSegments = useMemo(() => {
    return (roadmapData?.segments || []).filter(isSegmentAuthorized);
  }, [roadmapData, isSegmentAuthorized, authVersion]);

  const flatModules = useMemo(() => {
    const list = [];
    visibleSegments.forEach((seg, sIndex) => {
      (seg.modules || []).forEach((mod, mIndex) => {
        if (isModuleAuthorized(mod, seg)) {
          list.push({
            ...mod,
            segmentId: seg.segmentId,
            segmentTitle: seg.title,
            segmentIndex: sIndex,
            indexOverall: list.length + 1,
            moduleIndexInSegment: mIndex + 1
          });
        }
      });
    });
    return list;
  }, [visibleSegments, isModuleAuthorized]);

  // Global Flattened Topics Index across ALL authorized segments and modules for instant search
  const allFlattenedTopics = useMemo(() => {
    if (!visibleSegments) return [];
    const list = [];
    visibleSegments.forEach((seg, sIdx) => {
      (seg.modules || []).forEach((mod, mIdx) => {
        if (!isModuleAuthorized(mod, seg)) return;
        (mod.topics || []).forEach((topicStr, tIdx) => {
          list.push({
            topicTitle: topicStr,
            topicIndex: tIdx,
            moduleSlug: mod.slug,
            moduleTitle: mod.title,
            moduleId: mod.moduleId,
            segmentId: seg.segmentId,
            segmentTitle: seg.title,
            segmentIndex: sIdx,
            segmentTheme: SEGMENT_THEMES[sIdx % SEGMENT_THEMES.length],
            difficulty: mod.difficulty,
            estimatedHours: mod.estimatedHours,
            topicLink: `/${roadmapData.folder}/topic/${mod.slug}/${tIdx}`,
            moduleLink: `/${roadmapData.folder}/module/${mod.slug}`,
            indexOverall: list.length + 1
          });
        });
      });
    });
    return list;
  }, [visibleSegments, isModuleAuthorized, roadmapData]);

  // Completion & Progress Metrics
  const stats = useMemo(() => {
    const total = flatModules.length;
    let completedCount = 0;
    let completedHours = 0;
    let totalHours = 0;
    let bookmarkedCount = 0;

    flatModules.forEach(m => {
      const hrs = Number(m.estimatedHours) || 0;
      totalHours += hrs;
      if (isCompleted(m.moduleId)) {
        completedCount++;
        completedHours += hrs;
      }
      if (isBookmarked(m.moduleId)) {
        bookmarkedCount++;
      }
    });

    const percent = total > 0 ? Math.round((completedCount / total) * 100) : 0;
    return {
      total,
      completedCount,
      remainingCount: total - completedCount,
      percent,
      totalHours: roadmapData.course?.totalAllottedHours || totalHours,
      completedHours,
      bookmarkedCount,
      totalTopics: flatModules.reduce((acc, curr) => acc + (curr.topics?.length || 0), 0)
    };
  }, [flatModules, isCompleted, isBookmarked]);

  // Next suggested module
  const nextIncompleteModule = useMemo(() => {
    return flatModules.find(m => !isCompleted(m.moduleId) && isModuleVisible(m));
  }, [flatModules, isCompleted, isModuleVisible]);

  // Search & Filtering Logic
  const matchesSearch = useCallback((module) => {
    if (!search || !search.trim()) return true;
    const searchTerms = search.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (searchTerms.length === 0) return true;

    // Helper to safely convert strings/arrays/objects into searchable plain text
    const extractText = (val) => {
      if (val === null || val === undefined) return "";
      if (typeof val === "string") return val;
      if (typeof val === "number") return String(val);
      if (Array.isArray(val)) {
        return val.map(extractText).join(" ");
      }
      if (typeof val === "object") {
        return Object.values(val).map(extractText).join(" ");
      }
      return "";
    };

    const searchableBlob = [
      module.title,
      module.moduleId,
      module.slug,
      module.summary,
      module.segmentTitle,
      module.level,
      module.difficulty,
      module.topics,
      module.tags,
      module.learningOutcomes,
      module.miniProjects,
      module.useCases,
      module.careerSkills,
      module.commonMistakes
    ].map(extractText).join(" ").toLowerCase();

    // Check each term with flexible function syntax normalization (e.g. "let(" matches "let", "=xlookup" matches "xlookup")
    return searchTerms.every(term => {
      if (searchableBlob.includes(term)) return true;
      const cleanTerm = term.replace(/^[=\s]+/, "").replace(/[\(\),;:]+$/, "");
      if (!cleanTerm || cleanTerm.length < 2) return false;
      if (cleanTerm.length <= 3) {
        const regex = new RegExp(`(^|[^a-z0-9])${cleanTerm}([^a-z0-9]|$)`, "i");
        return regex.test(searchableBlob);
      }
      return searchableBlob.includes(cleanTerm);
    });
  }, [search]);

  const matchesFilters = useCallback((module) => {
    // Segment filter
    if (selectedSegment !== "all" && module.segmentId !== selectedSegment) {
      return false;
    }

    // Difficulty filter
    if (difficultyFilter !== "all") {
      const diff = (module.difficulty || "").toLowerCase();
      if (difficultyFilter === "easy" && !diff.includes("easy")) return false;
      if (difficultyFilter === "medium" && !diff.includes("medium")) return false;
      if (difficultyFilter === "advanced" && !diff.includes("advanced")) return false;
    }

    // Status filter
    if (statusFilter === "completed" && !isCompleted(module.moduleId)) return false;
    if (statusFilter === "incomplete" && isCompleted(module.moduleId)) return false;
    if (statusFilter === "bookmarked" && !isBookmarked(module.moduleId)) return false;
    if (statusFilter === "premium" && module.visibility !== "loggedIn") return false;

    // Search query
    return matchesSearch(module);
  }, [selectedSegment, difficultyFilter, statusFilter, isCompleted, isBookmarked, matchesSearch]);

  // Segments with filtered modules
  const filteredSegments = useMemo(() => {
    return visibleSegments.map((seg, sIndex) => {
      const filtered = (seg.modules || [])
        .filter(mod => isModuleAuthorized(mod, seg))
        .map((mod, mIndex) => ({
          ...mod,
          segmentId: seg.segmentId,
          segmentTitle: seg.title,
          segmentIndex: sIndex,
          moduleIndexInSegment: mIndex + 1
        }))
        .filter(matchesFilters);

      return {
        ...seg,
        theme: SEGMENT_THEMES[sIndex % SEGMENT_THEMES.length],
        filteredModules: filtered,
        totalModulesInSegment: (seg.modules || []).filter(m => isModuleAuthorized(m, seg)).length,
        completedInSegment: (seg.modules || []).filter(m => isCompleted(m.moduleId)).length
      };
    }).filter(seg => seg.filteredModules.length > 0);
  }, [visibleSegments, matchesFilters, isCompleted, isModuleAuthorized]);

  const totalFilteredCount = useMemo(() => {
    return filteredSegments.reduce((acc, s) => acc + s.filteredModules.length, 0);
  }, [filteredSegments]);

  const segmentMatchCounts = useMemo(() => {
    const map = {};
    filteredSegments.forEach((s) => {
      map[s.segmentId] = s.filteredModules.length;
    });
    return map;
  }, [filteredSegments]);

  // Matching Topics found across ALL segments for instant direct jump
  const matchingTopics = useMemo(() => {
    if (!search || !search.trim()) return [];
    const searchTerms = search.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (searchTerms.length === 0) return [];

    return allFlattenedTopics.filter(item => {
      const topicAliases = `topic ${item.topicIndex} topic${item.topicIndex} #${item.topicIndex} t${item.topicIndex}`;
      const searchBlob = `${item.topicTitle} ${item.moduleTitle} ${item.segmentTitle} ${item.moduleId} ${topicAliases}`.toLowerCase();
      return searchTerms.every(term => {
        if (searchBlob.includes(term)) return true;
        const cleanTerm = term.replace(/^[=\s]+/, "").replace(/[\(\),;:]+$/, "");
        if (!cleanTerm || cleanTerm.length < 2) return false;
        if (cleanTerm.length <= 3) {
          const regex = new RegExp(`(^|[^a-z0-9])${cleanTerm}([^a-z0-9]|$)`, "i");
          return regex.test(searchBlob);
        }
        return searchBlob.includes(cleanTerm);
      });
    });
  }, [allFlattenedTopics, search]);

  // Matching Modules found across ALL segments
  const matchingModules = useMemo(() => {
    if (!search || !search.trim()) return [];
    return flatModules.filter(matchesSearch);
  }, [flatModules, matchesSearch]);

  const teacher = roadmapData.teacher || defaultTeacher;

  // Reset Progress Handler
  const handleResetProgress = () => {
    if (window.confirm("Are you sure you want to reset all completion and bookmark progress for this course?")) {
      flatModules.forEach(m => {
        localStorage.removeItem(`${COMPLETED_KEY_PREFIX}${m.moduleId}`);
        localStorage.removeItem(`${BOOKMARKED_KEY_PREFIX}${m.moduleId}`);
      });
      localStorage.removeItem(LAST_VISITED_KEY);
      setLastVisited(null);
      setAuthVersion(v => v + 1);
      showToast("Progress reset successfully.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 selection:bg-sky-500/20 selection:text-sky-100 relative overflow-x-hidden">
      {/* Gentle diffused ambient glow (soothing low-contrast atmosphere) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-32 w-[34rem] h-[34rem] rounded-full bg-sky-500/[0.06] blur-3xl" />
        <div className="absolute top-1/4 -right-32 w-[30rem] h-[30rem] rounded-full bg-teal-500/[0.05] blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-[28rem] h-[28rem] rounded-full bg-indigo-500/[0.04] blur-3xl" />
      </div>
      <StudyTrackSeo type="roadmap" roadmapData={roadmapData} />
      
      {/* ========================================================== */}
      {/* Toast Notification */}
      {/* ========================================================== */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 shadow-xl backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span className="text-xs sm:text-sm font-medium">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 relative z-10">

        {/* ========================================================== */}
        {/* Course Header & Hero */}
        {/* ========================================================== */}
        <header className="mb-8 text-center relative rounded-3xl bg-gradient-to-b from-slate-900/75 via-slate-900/50 to-slate-900/30 border border-slate-700/45 px-5 sm:px-10 py-7 sm:py-9 shadow-xl backdrop-blur-md">
          
          {/* Top Pill Badges */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-950/60 text-slate-200 border border-slate-700/50">
              <GraduationCap size={13} className="text-sky-400" />
              {roadmapData.subjectCode || "LLM104"} · {roadmapData.course?.program || "Master of Law"}
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-950/60 text-slate-200 border border-slate-700/50">
              <Compass size={13} className="text-indigo-400" />
              {roadmapData.course?.semester || "Semester-I"} · {roadmapData.course?.academicYear || "2026"}
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-950/60 text-slate-200 border border-slate-700/50">
              <Clock size={13} className="text-emerald-400" />
              {roadmapData.course?.credits || 4} Credits ({roadmapData.course?.totalAllottedHours || 60} Total Hours)
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-slate-50 via-sky-100 to-teal-200 bg-clip-text text-transparent mb-3">
            {roadmapData.trackTitle || "Quantitative Analysis"}
          </h1>

          {/* Description */}
          <p className="max-w-3xl mx-auto text-slate-300/85 text-xs sm:text-sm md:text-base leading-relaxed mb-6">
            {roadmapData.description}
          </p>

          {/* DSA Quick Visual Studios Ribbon */}
          {(subjectKey === "dsa" || roadmapData?.folder === "dsa") && (
            <div className="max-w-4xl mx-auto mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-left">
              <Link
                to="/dsa/module/000_000_how-to-calculate-time-complexity-easy-guide"
                className="group p-3 rounded-2xl bg-slate-950/55 hover:bg-slate-900/85 border border-sky-500/25 hover:border-sky-400/50 transition"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-sky-300 font-semibold">Start Easy</div>
                <div className="text-xs font-semibold text-slate-100 group-hover:text-sky-200 mt-0.5 flex items-center justify-between">
                  <span>Time Complexity Guide</span>
                  <ArrowRight size={12} className="text-sky-400 shrink-0" />
                </div>
              </Link>
              <Link
                to="/dsa/module/002_001b_avl-self-balancing-trees"
                className="group p-3 rounded-2xl bg-slate-950/55 hover:bg-slate-900/85 border border-teal-500/25 hover:border-teal-400/50 transition"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-teal-300 font-semibold">10 Chapters</div>
                <div className="text-xs font-semibold text-slate-100 group-hover:text-teal-200 mt-0.5 flex items-center justify-between">
                  <span>AVL Self-Balancing Trees</span>
                  <ArrowRight size={12} className="text-teal-400 shrink-0" />
                </div>
              </Link>
              <Link
                to="/BinaryTreeVisualizer"
                className="group p-3 rounded-2xl bg-slate-950/55 hover:bg-slate-900/85 border border-indigo-500/25 hover:border-indigo-400/50 transition"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-indigo-300 font-semibold">Interactive Tool</div>
                <div className="text-xs font-semibold text-slate-100 group-hover:text-indigo-200 mt-0.5 flex items-center justify-between">
                  <span>BST / AVL Visualizer</span>
                  <ArrowRight size={12} className="text-indigo-400 shrink-0" />
                </div>
              </Link>
              <Link
                to="/tools/graph-algorithm-visualizer"
                className="group p-3 rounded-2xl bg-slate-950/55 hover:bg-slate-900/85 border border-emerald-500/25 hover:border-emerald-400/50 transition"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-semibold">Interactive Tool</div>
                <div className="text-xs font-semibold text-slate-100 group-hover:text-emerald-200 mt-0.5 flex items-center justify-between">
                  <span>Graph Algorithm Studio</span>
                  <ArrowRight size={12} className="text-emerald-400 shrink-0" />
                </div>
              </Link>
            </div>
          )}

          {/* Quick Academic Modals / Action Trigger Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => focusAndFind()}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl text-xs font-bold bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-md shadow-sky-950/50 transition-all cursor-pointer"
            >
              <Search size={14} />
              <span>Find Topic / Module</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-950/20 text-slate-950 font-mono text-[10px]">/</kbd>
            </button>

            <button
              onClick={() => setActiveTabModal(activeTabModal === "outcomes" ? null : "outcomes")}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                activeTabModal === "outcomes"
                  ? "bg-slate-800 border-slate-600 text-white shadow-sm"
                  : "bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
              }`}
            >
              <Award size={14} className="text-sky-400" />
              Course Outcomes (CO1–CO4)
              <ChevronDown size={13} className={`transition-transform ${activeTabModal === "outcomes" ? "rotate-180" : ""}`} />
            </button>

            <button
              onClick={() => setActiveTabModal(activeTabModal === "books" ? null : "books")}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                activeTabModal === "books"
                  ? "bg-slate-800 border-slate-600 text-white shadow-sm"
                  : "bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
              }`}
            >
              <BookOpen size={14} className="text-indigo-400" />
              Textbooks & References
              <ChevronDown size={13} className={`transition-transform ${activeTabModal === "books" ? "rotate-180" : ""}`} />
            </button>

            <button
              onClick={() => setActiveTabModal(activeTabModal === "prereq" ? null : "prereq")}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                activeTabModal === "prereq"
                  ? "bg-slate-800 border-slate-600 text-white shadow-sm"
                  : "bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
              }`}
            >
              <FileText size={14} className="text-emerald-400" />
              Prerequisites & Assessment
              <ChevronDown size={13} className={`transition-transform ${activeTabModal === "prereq" ? "rotate-180" : ""}`} />
            </button>
          </div>

          {/* ========================================================== */}
          {/* Interactive Collapsible Drawers / Modals */}
          {/* ========================================================== */}
          <AnimatePresence>
            {activeTabModal && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden max-w-4xl mx-auto mt-6 text-left"
              >
                <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/95 border border-slate-800 shadow-xl relative">
                  <button
                    onClick={() => setActiveTabModal(null)}
                    className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                  >
                    <X size={16} />
                  </button>

                  {/* Course Outcomes Panel */}
                  {activeTabModal === "outcomes" && (
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Award className="w-4 h-4 text-sky-400" />
                        <h3 className="text-sm sm:text-base font-bold text-white">Course Outcomes & Bloom's Taxonomy Mapping</h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {roadmapData.courseOutcomes?.map((co) => (
                          <div key={co.code} className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="px-2 py-0.5 rounded text-xs font-bold bg-slate-800 text-sky-300 border border-slate-700">
                                  {co.code}
                                </span>
                                <div className="flex gap-1">
                                  {co.learningLevels?.map((lvl) => (
                                    <span key={lvl} className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-900 text-slate-400 border border-slate-800">
                                      Level {lvl}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <p className="text-xs text-slate-300 leading-relaxed">{co.description}</p>
                            </div>
                            <div className="mt-3 pt-2 border-t border-slate-800/50 text-[11px] text-slate-400">
                              Mapped Modules: <span className="text-slate-300 font-mono">{co.mappedModules?.join(", ")}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Textbooks & References Panel */}
                  {activeTabModal === "books" && (
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <BookOpen className="w-4 h-4 text-indigo-400" />
                        <h3 className="text-sm sm:text-base font-bold text-white">Recommended Textbooks & Literature</h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Core Textbooks & Practice Repositories</h4>
                          <ul className="space-y-2">
                            {roadmapData.textBooks?.map((book, i) => (
                              <li key={i} className="text-xs text-slate-300 flex items-start gap-2 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                                <BookMarked size={14} className="text-indigo-400 shrink-0 mt-0.5" />
                                {typeof book === "string" ? (
                                  <span>{book}</span>
                                ) : (
                                  <div className="flex-1 min-w-0">
                                    <div className="font-semibold text-slate-200">{book.title}</div>
                                    {book.author && <div className="text-slate-400 text-[11px]">{book.author} ({book.edition || ""})</div>}
                                    {book.description && <div className="text-slate-500 text-[11px] mt-0.5 leading-relaxed">{book.description}</div>}
                                    {book.link && (
                                      <a
                                        href={book.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sky-400 hover:underline text-[10px] inline-flex items-center gap-1 mt-1 font-mono"
                                      >
                                        <span>Open Source / Repository</span>
                                        <ExternalLink size={10} />
                                      </a>
                                    )}
                                  </div>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Reference Literature & Guidelines</h4>
                          <ul className="space-y-2">
                            {roadmapData.referenceBooks?.map((ref, i) => (
                              <li key={i} className="text-xs text-slate-300 flex items-start gap-2 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                                <FileText size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                                <span>{ref}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Interactive Practice Repositories & Coding Challenge Suite */}
                      {Array.isArray(roadmapData.practiceRepositories) && roadmapData.practiceRepositories.length > 0 && (
                        <div className="mt-5 pt-4 border-t border-slate-800">
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2.5 flex items-center gap-1.5">
                            <Code2 size={14} className="text-amber-400" />
                            Official Interactive Coding Challenge Suite
                          </h4>
                          <div className="grid grid-cols-1 gap-3">
                            {roadmapData.practiceRepositories.map((repo, rIdx) => (
                              <div
                                key={rIdx}
                                className="p-3.5 rounded-xl bg-slate-950/90 border border-amber-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                              >
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-950/80 text-amber-300 border border-amber-800/80">
                                      {repo.totalExercises ? `${repo.totalExercises}+ Exercises` : "Open Source"}
                                    </span>
                                    <h5 className="text-xs font-bold text-slate-200">{repo.title}</h5>
                                  </div>
                                  <p className="text-[11px] text-slate-400 leading-relaxed max-w-2xl">{repo.description}</p>
                                </div>

                                <a
                                  href={repo.repository || repo.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 hover:text-amber-200 border border-amber-500/30 text-xs font-semibold transition shrink-0 self-start sm:self-auto"
                                >
                                  <Github size={13} />
                                  <span>View on GitHub</span>
                                  <ExternalLink size={12} />
                                </a>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Prerequisites & Assessment Panel */}
                  {activeTabModal === "prereq" && (
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <FileText className="w-4 h-4 text-emerald-400" />
                        <h3 className="text-sm sm:text-base font-bold text-white">Prerequisites & Examination Scheme</h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5">
                            <ShieldCheck size={13} className="text-emerald-400" /> Course Prerequisites
                          </h4>
                          <ul className="space-y-2">
                            {roadmapData.course?.prerequisites?.map((pre, i) => (
                              <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                                <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                                <span>{pre}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5">
                            <HelpCircle size={13} className="text-amber-400" /> Assessment Methodology
                          </h4>
                          <p className="text-xs text-slate-300 mb-3">
                            <span className="font-semibold text-slate-200">Evaluation:</span> {roadmapData.assessment?.type}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {roadmapData.assessment?.recommendedPractice?.map((item, i) => (
                              <span key={i} className="px-2 py-0.5 rounded text-[11px] bg-slate-900 border border-slate-800 text-slate-300">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* ========================================================== */}
        {/* Progress Analytics Dashboard & Quick Resume Bar */}
        {/* ========================================================== */}
        <section className="mb-8 p-5 sm:p-6 rounded-3xl bg-slate-900/55 border border-slate-700/40 shadow-lg backdrop-blur-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            
            {/* Left: Overall Progress Metric */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs uppercase tracking-wider font-semibold text-slate-400 flex items-center gap-1.5">
                  <TrendingUp size={13} className="text-slate-400" />
                  Your Course Progress
                </span>
                <span className="text-lg font-bold text-slate-200">{stats.percent}%</span>
              </div>
              
              {/* Progress Bar */}
              <div className="h-2.5 w-full bg-slate-800/70 rounded-full overflow-hidden mb-2.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.percent}%` }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-sky-500/90 to-indigo-500/90"
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>{stats.completedCount} of {stats.total} Modules Completed</span>
                <span>{stats.completedHours} / {stats.totalHours} hrs</span>
              </div>
            </div>

            {/* Middle: Quick Metrics Ticker */}
            <div className="lg:col-span-5 grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-xl bg-slate-950/45 border border-slate-800/45 text-center">
                <div className="text-base sm:text-lg font-bold text-slate-200">{stats.total}</div>
                <div className="text-[11px] text-slate-400">Total Modules</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/45 border border-slate-800/45 text-center">
                <div className="text-base sm:text-lg font-bold text-slate-200">{roadmapData.segments?.length || 5}</div>
                <div className="text-[11px] text-slate-400">Segments</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/45 border border-slate-800/45 text-center">
                <div className="text-base sm:text-lg font-bold text-slate-200">{stats.totalTopics}+</div>
                <div className="text-[11px] text-slate-400">Topics</div>
              </div>
            </div>

            {/* Right: Quick Action / Continue Learning */}
            <div className="lg:col-span-3 flex flex-col gap-2">
              {lastVisited ? (
                <Link
                  to={`/${roadmapData.folder}/module/${lastVisited.slug}`}
                  className="group flex items-center justify-between p-3 rounded-xl bg-slate-800/55 border border-slate-700/45 hover:border-slate-600/60 hover:bg-slate-800/80 transition"
                >
                  <div className="truncate pr-2">
                    <div className="text-[10px] uppercase tracking-wider text-sky-400 font-semibold flex items-center gap-1">
                      <Flame size={12} className="text-amber-400" /> Resume Learning
                    </div>
                    <div className="text-xs font-semibold text-slate-200 truncate">{lastVisited.title}</div>
                  </div>
                  <ArrowRight size={14} className="text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition shrink-0" />
                </Link>
              ) : nextIncompleteModule ? (
                <Link
                  to={`/${roadmapData.folder}/module/${nextIncompleteModule.slug}`}
                  className="group flex items-center justify-between p-3 rounded-xl bg-slate-800/55 border border-slate-700/45 hover:border-slate-600/60 hover:bg-slate-800/80 transition"
                >
                  <div className="truncate pr-2">
                    <div className="text-[10px] uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-1">
                      <Flame size={12} className="text-emerald-400" /> Start First Module
                    </div>
                    <div className="text-xs font-semibold text-slate-200 truncate">{nextIncompleteModule.title}</div>
                  </div>
                  <ArrowRight size={14} className="text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition shrink-0" />
                </Link>
              ) : (
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-center text-xs text-slate-400 font-medium">
                  All modules completed!
                </div>
              )}

              {stats.completedCount > 0 && (
                <button
                  onClick={handleResetProgress}
                  className="text-[11px] text-slate-500 hover:text-slate-400 flex items-center justify-center gap-1 hover:underline transition self-center"
                >
                  <RotateCcw size={11} /> Reset progress
                </button>
              )}
            </div>

          </div>
        </section>

        {/* ========================================================== */}
        {/* Excel Teacher & Student Live Data & Logic Workbench        */}
        {/* ========================================================== */}
        {(subjectKey === "excel" || roadmapData?.folder === "excel") && (
          <Suspense fallback={null}>
            <ExcelTeachingWorkbench
              roadmapFolder={roadmapData?.folder || "excel"}
              onApplySearch={(term) => {
                setSearch(term);
                expandAllSegments();
                setTimeout(() => {
                  searchSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                }, 80);
              }}
            />
          </Suspense>
        )}

        {/* ========================================================== */}
        {/* Filter, Search & View Controls */}
        {/* ========================================================== */}
        <section ref={searchSectionRef} className="mb-8 space-y-4 scroll-mt-20">
          
          {/* Prominent Find Card: High-Contrast Input + Dedicated Find Button + Quick-Find Topics */}
          <div className="rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/85 to-sky-950/35 border border-sky-500/35 p-4 sm:p-5 shadow-xl space-y-3.5 backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-sky-500/15 border border-sky-400/35 text-sky-300">
                  <Search size={15} />
                </span>
                <div>
                  <h2 className="text-xs sm:text-sm font-bold text-slate-100">
                    Find Modules, Algorithms &amp; Topics
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    Type a keyword (e.g., <span className="text-sky-300 font-mono">AVL</span>, <span className="text-sky-300 font-mono">Linked List</span>, <span className="text-sky-300 font-mono">N-Queens</span>) or press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 font-mono text-[10px]">/</kbd> anywhere
                  </p>
                </div>
              </div>

              {/* View Mode & Result Count */}
              <div className="flex items-center gap-2.5">
                <span className="text-xs text-slate-400">
                  Showing <strong className="text-sky-300">{totalFilteredCount}</strong> of {stats.total} modules
                </span>

                <div className="flex items-center p-0.5 rounded-lg bg-slate-950/70 border border-slate-800">
                  <button
                    onClick={() => setViewMode("grid")}
                    title="Grid View"
                    className={`p-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition cursor-pointer ${
                      viewMode === "grid"
                        ? "bg-slate-800 text-slate-100 shadow-sm"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    <LayoutGrid size={14} />
                    <span className="hidden md:inline">Grid</span>
                  </button>

                  <button
                    onClick={() => setViewMode("timeline")}
                    title="Timeline / Sequential View"
                    className={`p-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition cursor-pointer ${
                      viewMode === "timeline"
                        ? "bg-slate-800 text-slate-100 shadow-sm"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    <ListOrdered size={14} />
                    <span className="hidden md:inline">Timeline</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Search Input + Explicit Prominent FIND Button */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!search.trim()) {
                  searchInputRef.current?.focus();
                } else {
                  expandAllSegments();
                }
              }}
              className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-sky-400 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Find module, algorithm, C code topic, or concept..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-20 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700/80 text-slate-100 placeholder:text-slate-500 text-xs sm:text-sm focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition shadow-inner"
                />
                {search ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      searchInputRef.current?.focus();
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-medium transition cursor-pointer inline-flex items-center gap-1"
                  >
                    <X size={12} /> Clear
                  </button>
                ) : (
                  <span className="hidden sm:inline-flex items-center gap-1 absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-slate-500 pointer-events-none">
                    Ctrl+K
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-md shadow-sky-950/50 inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <Search size={15} />
                <span>Find</span>
              </button>
            </form>

            {/* Quick-Find Topic Chips for DSA */}
            {(subjectKey === "dsa" || roadmapData?.folder === "dsa") && (
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <span className="text-[11px] font-semibold text-slate-400 mr-1">Quick Find:</span>
                {[
                  "Linked List",
                  "AVL",
                  "Recursion",
                  "Backtracking",
                  "Binary Search",
                  "Greedy",
                  "DP",
                  "Graphs",
                  "Sorting",
                  "Complexity",
                ].map((tag) => {
                  const active = search.trim().toLowerCase() === tag.toLowerCase();
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        if (active) {
                          setSearch("");
                        } else {
                          setSearch(tag);
                          expandAllSegments();
                        }
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition cursor-pointer border ${
                        active
                          ? "bg-sky-500 text-slate-950 border-sky-300 font-bold"
                          : "bg-slate-950/75 hover:bg-slate-800 border-slate-800 hover:border-sky-500/40 text-slate-300 hover:text-sky-200"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* ========================================================== */}
          {/* Quick Topic & Module Jump Results Overlay */}
          {/* ========================================================== */}
          {search.trim().length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="p-4 sm:p-5 rounded-2xl bg-slate-900/95 border border-cyan-500/40 shadow-2xl space-y-4 backdrop-blur-md"
            >
              {/* Results Top Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-cyan-950 border border-cyan-700/60 text-cyan-300">
                    <Zap className="w-4 h-4 text-amber-400" />
                  </span>
                  <div>
                    <div className="text-xs font-bold text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
                      <span>Quick Topic Jump</span>
                      <span className="text-cyan-300">"{search}"</span>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      Found <strong className="text-cyan-300">{matchingTopics.length}</strong> topic{matchingTopics.length === 1 ? "" : "s"} &amp; <strong className="text-sky-300">{matchingModules.length}</strong> module{matchingModules.length === 1 ? "" : "s"} across all course segments
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSearch("")}
                    className="px-2.5 py-1 rounded-lg bg-slate-800/70 hover:bg-slate-800 text-slate-300 text-xs font-medium transition cursor-pointer border border-slate-700/50"
                  >
                    Clear Search
                  </button>
                </div>
              </div>

              {/* Section 1: Matching Topics across ALL Segments */}
              {matchingTopics.length > 0 ? (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles size={12} className="text-cyan-400" />
                    <span>Direct Topic Links ({matchingTopics.length}):</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-80 overflow-y-auto pr-1">
                    {matchingTopics.map((item, idx) => (
                      <Link
                        key={idx}
                        to={item.topicLink}
                        onClick={() => recordVisit({ slug: item.moduleSlug, title: item.moduleTitle, moduleId: item.moduleId }, item.segmentId, item.segmentTitle)}
                        className="group p-3 rounded-xl bg-slate-950/80 hover:bg-slate-950 border border-slate-800/80 hover:border-cyan-500/60 transition-all flex flex-col justify-between shadow-sm hover:shadow-cyan-950/30"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-1.5 mb-1.5">
                            <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold border ${item.segmentTheme.badge}`}>
                              {item.segmentTitle.split("–")[0].split("-")[0].trim()}
                            </span>
                            <span className="text-[10px] font-mono font-bold text-amber-300 bg-amber-950/60 border border-amber-800/50 px-2 py-0.5 rounded-full">
                              Topic #{item.topicIndex}
                            </span>
                          </div>

                          <div className="text-xs font-semibold text-white group-hover:text-cyan-300 transition-colors leading-snug line-clamp-2">
                            <HighlightedText text={item.topicTitle} search={search} />
                          </div>
                        </div>

                        <div className="mt-2.5 pt-2 border-t border-slate-800/45 flex items-center justify-between text-[11px] text-slate-400">
                          <span className="truncate max-w-[150px] sm:max-w-[200px] text-slate-500 text-[10px] font-sans">
                            Module: {item.moduleTitle}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {isBengaliEnabled && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setBengaliModalData({
                                    topicIndex: item.topicIndex,
                                    topicTitle: item.topicTitle,
                                    moduleTitle: item.moduleTitle,
                                    moduleSlug: item.moduleSlug,
                                    subjectKey: roadmapData?.folder
                                  });
                                }}
                                className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 hover:text-white border border-emerald-800/80 transition flex items-center gap-1 cursor-pointer"
                                title={`সহজ বাংলায় বুঝুন: ${item.topicTitle}`}
                              >
                                <BookOpen size={10} />
                                <span>বাংলা</span>
                              </button>
                            )}
                            <span className="font-bold text-cyan-400 group-hover:text-cyan-300 flex items-center gap-1 text-[11px] font-mono">
                              Open <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-slate-950 text-center text-xs text-slate-400 font-medium">
                  No individual topic titles directly matched "{search}". Check the matching modules below or try searching terms like <em>"matrix"</em>, <em>"tree"</em>, <em>"pointer"</em>, or <em>"Topic 3"</em>.
                </div>
              )}
            </motion.div>
          )}

          {/* Organized Segment Navigator & Secondary Filters */}
          <div className="rounded-2xl bg-slate-900/50 border border-slate-800/60 p-3.5 sm:p-4 space-y-3 backdrop-blur-sm">
          {/* Segment Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-slate-400 mr-1 flex items-center gap-1 shrink-0">
              <Layers size={12} className="text-sky-400" /> Track Segments:
            </span>

            <button
              onClick={() => {
                setSelectedSegment("all");
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                selectedSegment === "all"
                  ? "bg-sky-500/20 border border-sky-400/50 text-sky-100 font-semibold"
                  : "bg-slate-950/50 border border-slate-800/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
              }`}
            >
              All ({(search.trim() || difficultyFilter !== "all" || statusFilter !== "all") ? totalFilteredCount : (visibleSegments?.length || 0)})
            </button>

            {visibleSegments?.map((seg, idx) => {
              const totalCount = (seg.modules || []).filter(m => isModuleAuthorized(m, seg)).length;
              const matchCount = segmentMatchCounts[seg.segmentId] || 0;
              const isSelected = selectedSegment === seg.segmentId;
              const theme = SEGMENT_THEMES[idx % SEGMENT_THEMES.length];
              const isFilteringActive = Boolean(search.trim() || difficultyFilter !== "all" || statusFilter !== "all");

              return (
                <button
                  key={seg.segmentId}
                  onClick={() => {
                    if (isSelected) {
                      setSelectedSegment("all");
                    } else {
                      setSelectedSegment(seg.segmentId);
                      expandOnlySegment(seg.segmentId);
                    }
                  }}
                  title={seg.title}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-medium transition flex items-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? "bg-sky-500/20 border border-sky-400/50 text-sky-100 font-semibold shadow-sm"
                      : isFilteringActive && matchCount === 0
                      ? "bg-slate-950/35 border border-slate-800/35 text-slate-600 opacity-50"
                      : "bg-slate-950/50 border border-slate-800/60 text-slate-300 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  <span className={`inline-block w-1.5 h-1.5 rounded-full shrink-0 ${theme.dot}`} />
                  <span>
                    {formatSegmentChipLabel(seg.title || seg.segmentTitle || "")} ({isFilteringActive ? matchCount : totalCount})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Secondary Filter Chips: Difficulty & Completion Status */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <span className="text-xs font-medium text-slate-400 mr-1">Filter:</span>

            {/* Difficulty pills */}
            <div className="flex items-center gap-1 bg-slate-900/60 p-0.5 rounded-lg border border-slate-800/50">
              {["all", "easy", "medium", "advanced"].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setDifficultyFilter(lvl)}
                  className={`px-2 py-0.5 rounded-md text-[11px] capitalize transition ${
                    difficultyFilter === lvl
                      ? "bg-slate-800 text-slate-200 font-medium"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {lvl === "all" ? "All Levels" : lvl}
                </button>
              ))}
            </div>

            {/* Status pills */}
            <div className="flex items-center gap-1 bg-slate-900/60 p-0.5 rounded-lg border border-slate-800/50">
              <button
                onClick={() => setStatusFilter("all")}
                className={`px-2 py-0.5 rounded-md text-[11px] transition ${
                  statusFilter === "all"
                    ? "bg-slate-800 text-slate-200 font-medium"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                All Status
              </button>

              <button
                onClick={() => setStatusFilter(statusFilter === "incomplete" ? "all" : "incomplete")}
                className={`px-2 py-0.5 rounded-md text-[11px] transition flex items-center gap-1 ${
                  statusFilter === "incomplete"
                    ? "bg-slate-800 text-slate-200 font-medium"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <Circle size={9} className="text-slate-400" />
                Unfinished ({stats.remainingCount})
              </button>

              <button
                onClick={() => setStatusFilter(statusFilter === "completed" ? "all" : "completed")}
                className={`px-2 py-0.5 rounded-md text-[11px] transition flex items-center gap-1 ${
                  statusFilter === "completed"
                    ? "bg-slate-800 text-slate-200 font-medium"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <CheckCircle2 size={10} className="text-emerald-400" />
                Completed ({stats.completedCount})
              </button>

              <button
                onClick={() => setStatusFilter(statusFilter === "bookmarked" ? "all" : "bookmarked")}
                className={`px-2 py-0.5 rounded-md text-[11px] transition flex items-center gap-1 ${
                  statusFilter === "bookmarked"
                    ? "bg-slate-800 text-slate-200 font-medium"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <Bookmark size={10} className="text-amber-400" />
                Bookmarked ({stats.bookmarkedCount})
              </button>
            </div>

            {/* Clear All Filters Button if any active */}
            {(selectedSegment !== "all" || difficultyFilter !== "all" || statusFilter !== "all" || search) && (
              <button
                onClick={() => {
                  setSelectedSegment("all");
                  setDifficultyFilter("all");
                  setStatusFilter("all");
                  setSearch("");
                }}
                className="px-2.5 py-1 rounded-lg text-[11px] text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/70 transition flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw size={10} /> Reset Filters
              </button>
            )}

          </div>
          </div>

        </section>

        {/* ========================================================== */}
        {/* Auth Status Notification Banner */}
        {/* ========================================================== */}
        {!isLoggedIn() ? (
          <div className="mb-8 p-3 rounded-xl bg-slate-900/55 border border-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-400 text-xs">
            <div className="flex items-center gap-2 text-center sm:text-left">
              <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>
                Browsing public roadmap modules. Sign in to unlock complete tracking and premium exercises.
              </span>
            </div>
            <Link
              to="/login"
              className="px-3 py-1 rounded-lg bg-slate-800/70 hover:bg-slate-800 text-slate-200 border border-slate-700/50 font-medium text-xs transition shrink-0"
            >
              Sign In
            </Link>
          </div>
        ) : (
          <div className="mb-8 p-3 rounded-xl bg-slate-900/55 border border-slate-800/50 flex items-center justify-between gap-2 text-slate-400 text-xs">
            <div className="flex items-center gap-2">
              <Unlock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Full Access Active · All {roadmapData.trackTitle || "course"} modules, interactive tests, and exercises available.</span>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* Segmented Curriculum Modules View */}
        {/* ========================================================== */}
        {filteredSegments.length > 0 ? (
          <div className="space-y-6">
            {/* Toolbar for quick expand/collapse */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1 pb-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers size={13} className="text-sky-400" />
                  Curriculum Segments
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  ({filteredSegments.length} total)
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={expandAllSegments}
                  className="px-2.5 py-1 rounded-lg bg-slate-900/70 hover:bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-800/60 transition flex items-center gap-1"
                  title="Expand all segments"
                >
                  <ChevronDown size={13} />
                  <span>Expand All</span>
                </button>

                <button
                  type="button"
                  onClick={() => activeSegmentId && expandOnlySegment(activeSegmentId)}
                  className="px-2.5 py-1 rounded-lg bg-slate-900/70 hover:bg-slate-800/80 text-slate-400 hover:text-sky-300 border border-slate-800/60 transition flex items-center gap-1"
                  title="Minimize others and keep only the active segment open"
                >
                  <Sparkles size={12} className="text-sky-400" />
                  <span>Focus Current</span>
                </button>

                <button
                  type="button"
                  onClick={collapseAllSegments}
                  className="px-2.5 py-1 rounded-lg bg-slate-900/70 hover:bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-800/60 transition flex items-center gap-1"
                  title="Minimize all segments"
                >
                  <ChevronUp size={13} />
                  <span>Collapse All</span>
                </button>
              </div>
            </div>

            {/* Segment Sections */}
            {filteredSegments.map((segment) => {
              const theme = segment.theme;
              const segmentPercent = segment.totalModulesInSegment > 0
                ? Math.round((segment.completedInSegment / segment.totalModulesInSegment) * 100)
                : 0;
              const isSearchingOrFiltering = Boolean(search.trim() || selectedSegment !== "all" || difficultyFilter !== "all" || statusFilter !== "all");
              const isExpanded = isSearchingOrFiltering ? true : expandedSegments[segment.segmentId] === true;
              const isCurrent = activeSegmentId === segment.segmentId;

              return (
                <section
                  key={segment.segmentId}
                  id={`segment-${segment.segmentId}`}
                  className={`rounded-2xl border border-l-4 ${theme.leftBar} transition-all duration-200 backdrop-blur-md ${
                    isExpanded
                      ? isCurrent
                        ? "border-slate-700/60 bg-slate-900/65 shadow-xl shadow-slate-950/30 p-5 sm:p-6 md:p-7"
                        : "border-slate-800/65 bg-slate-900/50 p-5 sm:p-6 md:p-7"
                      : isCurrent
                      ? "border-slate-700/50 bg-slate-900/45 hover:bg-slate-900/65 p-4 sm:px-6 sm:py-4"
                      : "border-slate-800/55 bg-slate-900/35 hover:bg-slate-900/55 hover:border-slate-700/50 p-4 sm:px-6 sm:py-4"
                  }`}
                >
                  {/* Segment Header (Clickable Accordion) */}
                  <div
                    onClick={() => toggleSegment(segment.segmentId)}
                    className={`cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-3.5 select-none ${
                      isExpanded ? "pb-2" : "pb-0"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                          isExpanded
                            ? "bg-slate-900/70 text-slate-300 border-slate-700/50"
                            : "bg-slate-950/50 text-slate-400 border-slate-800/50"
                        }`}>
                          {segment.level || "Core Segment"}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock size={11} className="text-slate-400" />
                          {segment.allocatedHours} Hours
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Layers size={11} className="text-slate-400" />
                          {segment.totalModulesInSegment} Modules
                        </span>
                        {segment.visibility === "admin" && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-950/90 text-rose-300 border border-rose-600/70 flex items-center gap-1 shadow-sm">
                            <ShieldCheck size={10} className="text-rose-400" /> Admin Exclusive
                          </span>
                        )}
                        {segment.visibility === "admin-teacher" && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-950/90 text-amber-300 border border-amber-600/70 flex items-center gap-1 shadow-sm">
                            <ShieldCheck size={10} className="text-amber-400" /> Faculty & Admin Exclusive
                          </span>
                        )}
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-950/90 text-sky-300 border border-sky-600/70 flex items-center gap-1 shadow-sm">
                            <Sparkles size={10} className="text-sky-400" /> Current Segment
                          </span>
                        )}
                      </div>

                      <h2 className={`font-bold transition-colors flex items-center gap-2 ${
                        isExpanded
                          ? "text-lg sm:text-xl md:text-2xl text-white group-hover:text-sky-300"
                          : "text-base sm:text-lg text-slate-200 group-hover:text-sky-300"
                      }`}>
                        <Layers className={`w-4 h-4 sm:w-5 sm:h-5 ${theme.accent}`} />
                        <span>{segment.title}</span>
                      </h2>

                      {segment.summary && (
                        <p className={`text-slate-400 mt-1 max-w-3xl leading-relaxed ${
                          isExpanded
                            ? "text-xs sm:text-sm line-clamp-2"
                            : "text-xs line-clamp-1 text-slate-500 group-hover:text-slate-400"
                        }`}>
                          {segment.summary}
                        </p>
                      )}
                    </div>

                    {/* Right side: Progress Badge + Minimize/Expand Button */}
                    <div className="flex items-center gap-2.5 self-start md:self-auto shrink-0">
                      <div className={`flex items-center gap-2.5 rounded-xl border ${
                        isExpanded
                          ? "bg-slate-950/50 px-3.5 py-2 border-slate-800/50"
                          : "bg-slate-950/35 px-3 py-1.5 border-slate-800/40"
                      }`}>
                        <div className="text-right">
                          <div className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">Progress</div>
                          <div className="text-xs font-semibold text-slate-300">
                            {segment.completedInSegment} / {segment.totalModulesInSegment} Done
                          </div>
                        </div>
                        <div className={`rounded-full border flex items-center justify-center font-semibold text-slate-300 ${
                          isExpanded
                            ? "w-8 h-8 bg-slate-900/80 border-slate-700/60 text-xs"
                            : "w-7 h-7 bg-slate-900/60 border-slate-800/60 text-[11px]"
                        }`}>
                          {segmentPercent}%
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSegment(segment.segmentId);
                        }}
                        className={`rounded-xl border text-xs font-medium transition flex items-center gap-1.5 ${
                          isExpanded
                            ? "p-2 bg-slate-800/70 text-slate-200 border-slate-700/50 hover:bg-slate-800"
                            : "py-1.5 px-2.5 bg-slate-900/60 text-sky-400 border-slate-800/60 hover:bg-slate-800/70 hover:border-slate-700/60"
                        }`}
                        title={isExpanded ? "Minimize this segment" : "Expand this segment"}
                      >
                        {isExpanded ? (
                          <>
                            <span className="hidden sm:inline text-[11px]">Minimize</span>
                            <ChevronUp size={14} />
                          </>
                        ) : (
                          <>
                            <span className="hidden sm:inline text-[11px] font-semibold">Expand</span>
                            <ChevronDown size={14} />
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Clean Single-Row Progress + Toggle */}
                  {!isExpanded && (
                    <div className="mt-2 h-1 w-full bg-slate-800/60 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${theme.bar}`}
                        style={{ width: `${segmentPercent}%` }}
                      />
                    </div>
                  )}

                  {/* Modules Display (Expanded Body with Smooth Animation) */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 mt-3 border-t border-slate-800/80">
                          {viewMode === "grid" ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {segment.filteredModules.map((module) => (
                                <ModuleCard
                                  key={module.moduleId}
                                  module={module}
                                  theme={theme}
                                  search={search}
                                  isCompleted={isCompleted(module.moduleId)}
                                  isBookmarked={isBookmarked(module.moduleId)}
                                  isExpanded={!!expandedTopics[module.moduleId]}
                                  isLocked={!isModuleVisible(module)}
                                  copiedSlug={copiedSlug}
                                  onToggleComplete={() => toggleCompleted(module.moduleId, module.title)}
                                  onToggleBookmark={() => toggleBookmark(module.moduleId, module.title)}
                                  onToggleExpand={() => toggleTopicExpand(module.moduleId)}
                                  onCopyLink={() => copyDirectLink(module.slug, module.title)}
                                  onRecordVisit={() => recordVisit(module, segment.segmentId, segment.title)}
                                  roadmapFolder={roadmapData.folder}
                                  onOpenBengaliModal={isBengaliEnabled ? (modalData) => setBengaliModalData(modalData) : null}
                                />
                              ))}
                            </div>
                          ) : (
                            /* Timeline View */
                            <div className="relative pl-6 sm:pl-7 border-l border-slate-800 space-y-5">
                              {segment.filteredModules.map((module) => (
                                <div key={module.moduleId} className="relative">
                                  {/* Timeline Dot */}
                                  <div
                                    className={`absolute -left-[30px] sm:-left-[35px] top-4 w-4 h-4 rounded-full border flex items-center justify-center ${
                                      isCompleted(module.moduleId)
                                        ? "bg-emerald-600 border-emerald-400 text-slate-950"
                                        : "bg-slate-900 border-slate-700 text-slate-500"
                                    }`}
                                  >
                                    {isCompleted(module.moduleId) ? <Check size={10} /> : <div className="w-1 h-1 rounded-full bg-slate-500" />}
                                  </div>

                                  <ModuleCard
                                    module={module}
                                    theme={theme}
                                    search={search}
                                    isCompleted={isCompleted(module.moduleId)}
                                    isBookmarked={isBookmarked(module.moduleId)}
                                    isExpanded={!!expandedTopics[module.moduleId]}
                                    isLocked={!isModuleVisible(module)}
                                    copiedSlug={copiedSlug}
                                    onToggleComplete={() => toggleCompleted(module.moduleId, module.title)}
                                    onToggleBookmark={() => toggleBookmark(module.moduleId, module.title)}
                                    onToggleExpand={() => toggleTopicExpand(module.moduleId)}
                                    onCopyLink={() => copyDirectLink(module.slug, module.title)}
                                    onRecordVisit={() => recordVisit(module, segment.segmentId, segment.title)}
                                    roadmapFolder={roadmapData.folder}
                                    onOpenBengaliModal={isBengaliEnabled ? (modalData) => setBengaliModalData(modalData) : null}
                                  />
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Logged in prompt for locked modules */}
                          {!isLoggedIn() && segment.modules.some(m => m.visibility === "loggedIn") && (
                            <div className="mt-4 p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs text-slate-400">
                              <div className="flex items-center gap-2">
                                <Lock size={13} className="text-slate-400" />
                                <span>Additional case studies and practice tests require login.</span>
                              </div>
                              <Link to="/login" className="font-semibold text-slate-200 hover:underline">
                                Sign In →
                              </Link>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </section>
              );
            })}
          </div>
        ) : (
          /* Empty Search State */
          <div className="text-center py-14 px-4 rounded-2xl bg-slate-900/50 border border-slate-800">
            <Search className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-200 mb-1">No modules found matching your search</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto mb-5">
              We couldn't find any modules matching "{search}".
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedSegment("all");
                setDifficultyFilter("all");
                setStatusFilter("all");
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs transition border border-slate-700"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* ========================================================== */}
        {/* Teacher / Instructor Profile & Institutional Card */}
        {/* ========================================================== */}
        <TeacherProfileCard teacher={roadmapData?.teacher} />

        {/* ========================================================================= */}
        {/* BENGALI TOPIC EXPLANATION MODAL */}
        {/* ========================================================================= */}
        <Suspense fallback={null}>
          {isBengaliEnabled && bengaliModalData && (
            <TopicBengaliExplanationModal
              isOpen={!!bengaliModalData}
              onClose={() => setBengaliModalData(null)}
              topicIndex={bengaliModalData.topicIndex}
              topicTitle={bengaliModalData.topicTitle}
              moduleTitle={bengaliModalData.moduleTitle}
              moduleSlug={bengaliModalData.moduleSlug}
              subjectKey={bengaliModalData.subjectKey || roadmapData?.folder}
            />
          )}
        </Suspense>

        {/* ========================================================== */}
        {/* Footer */}
        {/* ========================================================== */}
        <footer className="text-center pt-6 pb-10 border-t border-slate-800 text-xs text-slate-500 space-y-1.5">
          <p>
            © {new Date().getFullYear()} {roadmapData.institute?.name || "Coder & AccoTax"} · {roadmapData.trackTitle} ({roadmapData.subjectCode || "LLM104"})
          </p>
          <p className="text-[11px] text-slate-600">
            {roadmapData.course?.program || "Learning Curriculum"} · {roadmapData.trackTitle || "Course"}
          </p>
        </footer>

      </div>
    </div>
  );
}

// =========================================================================
// Reusable Rich Module Card Component (Refined Muted Styling)
// =========================================================================
function ModuleCard({
  module,
  theme,
  search = "",
  isCompleted,
  isBookmarked,
  isExpanded,
  isLocked,
  copiedSlug,
  onToggleComplete,
  onToggleBookmark,
  onToggleExpand,
  onCopyLink,
  onRecordVisit,
  roadmapFolder,
  onOpenBengaliModal
}) {
  const topicsCount = module.topics?.length || 0;
  const isCopied = copiedSlug === module.slug;

  // Difficulty badge dot indicator
  const getDifficultyDot = (diff = "") => {
    const d = diff.toLowerCase();
    if (d.includes("easy")) return "bg-emerald-400";
    if (d.includes("advanced")) return "bg-rose-400";
    return "bg-amber-400";
  };

  const searchTerms = search ? search.toLowerCase().trim().split(/\s+/).filter(Boolean) : [];

  return (
    <div
      className={`rounded-2xl p-5 transition-all duration-200 flex flex-col justify-between shadow-sm ${
        isCompleted
          ? "border border-emerald-900/40 bg-slate-900/45 hover:bg-slate-900/65"
          : isLocked
          ? "border border-slate-800/40 bg-slate-900/30"
          : "border border-slate-800/65 bg-slate-900/65 hover:bg-slate-900/85 hover:border-slate-600/60 hover:shadow-md"
      }`}
    >
      <div>
        
        {/* Top Header Line: Module Index + Clean Meta Pill + Bookmark */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className={`inline-flex h-5 px-2 items-center justify-center rounded-md border text-[10px] font-mono font-semibold ${theme.badge}`}>
              Module {module.moduleIndexInSegment || module.indexOverall || "M"}
            </span>

            {isCompleted && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-950/60 text-emerald-300 border border-emerald-700/40">
                <CheckCircle2 size={10} className="text-emerald-400" /> Completed
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            {/* Copy link button */}
            <button
              onClick={onCopyLink}
              title="Copy direct module link"
              className="p-1 rounded-md text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition relative cursor-pointer"
            >
              {isCopied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
            </button>

            {/* Bookmark button */}
            <button
              onClick={onToggleBookmark}
              title={isBookmarked ? "Remove bookmark" : "Bookmark module"}
              className={`p-1 rounded-md transition cursor-pointer ${
                isBookmarked
                  ? "text-amber-400 bg-slate-800"
                  : "text-slate-500 hover:text-slate-300 hover:bg-slate-800"
              }`}
            >
              {isBookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
            </button>
          </div>
        </div>

        {/* Module Title */}
        <Link
          to={`/${roadmapFolder}/module/${module.slug}`}
          onClick={onRecordVisit}
          className="group block"
        >
          <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-sky-300 transition-colors flex items-start gap-2 leading-snug">
            <Code2 size={16} className={`shrink-0 mt-0.5 ${isCompleted ? "text-emerald-400" : theme.accent}`} />
            <span><HighlightedText text={module.title} search={search} /></span>
          </h3>
        </Link>

        {/* Module Summary */}
        {module.summary && (
          <p className="mt-1.5 text-xs text-slate-400 leading-relaxed line-clamp-2">
            <HighlightedText text={module.summary} search={search} />
          </p>
        )}

        {/* Topics Accordion Preview with Clickable Jump Links */}
        {topicsCount > 0 && (
          <div className="mt-3">
            <div className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 mb-1.5 flex items-center justify-between">
              <span>Topics &amp; Interactive Studios:</span>
              <span className="text-[9px] text-slate-600 font-mono">Click to open</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(isExpanded ? module.topics : module.topics.slice(0, 3)).map((topic, i) => {
                const topicAliases = `topic ${i} topic${i} #${i} t${i}`;
                const isMatch = searchTerms.length > 0 && searchTerms.some(t => `${topic} ${topicAliases}`.toLowerCase().includes(t));

                return (
                  <div
                    key={i}
                    className="inline-flex items-center rounded-lg border border-slate-800/50 bg-slate-950/55 hover:border-slate-700/60 transition-all max-w-full overflow-hidden shadow-xs group/item"
                  >
                    <Link
                      to={`/${roadmapFolder}/topic/${module.slug}/${i}`}
                      onClick={onRecordVisit}
                      title={`Open Topic #${i}: ${topic}`}
                      className={`group/t px-2 py-1 text-[10px] transition-all flex items-center gap-1.5 max-w-full ${
                        isMatch
                          ? "bg-cyan-950/90 text-cyan-200 font-bold"
                          : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
                      }`}
                    >
                      <span className={`font-mono text-[9px] font-bold px-1 py-0.2 rounded ${isMatch ? "bg-cyan-900 text-amber-300" : "bg-slate-900 text-slate-500"}`}>
                        T{i}
                      </span>
                      <span className="truncate max-w-[130px] sm:max-w-[170px]">
                        <HighlightedText text={topic} search={search} />
                      </span>
                      <ArrowRight size={10} className={`shrink-0 transition-opacity ${isMatch ? "opacity-100 text-cyan-300" : "opacity-0 group-hover/t:opacity-100 text-sky-400"}`} />
                    </Link>

                    {/* Bengali Explanation Quick Button */}
                    {onOpenBengaliModal && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onOpenBengaliModal({
                            topicIndex: i,
                            topicTitle: topic,
                            moduleTitle: module.title,
                            moduleSlug: module.slug,
                            subjectKey: roadmapFolder
                          });
                        }}
                        title={`সহজ বাংলায় বুঝুন: ${topic}`}
                        className="px-1.5 py-1 text-[9px] font-semibold bg-emerald-950/70 hover:bg-emerald-900 text-emerald-400 hover:text-emerald-200 border-l border-emerald-900/60 transition-colors flex items-center gap-0.5 cursor-pointer shrink-0"
                      >
                        <BookOpen size={9} />
                        <span className="font-sans">বাংলা</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {topicsCount > 3 && (
              <button
                onClick={onToggleExpand}
                className="mt-1.5 inline-flex items-center gap-1 text-[10px] text-slate-400 hover:text-slate-200 font-medium transition cursor-pointer"
              >
                {isExpanded ? (
                  <>
                    <ChevronUp size={11} /> Show less topics
                  </>
                ) : (
                  <>
                    <ChevronDown size={11} /> +{topicsCount - 3} more clickable topics &amp; worked examples
                  </>
                )}
              </button>
            )}
          </div>
        )}

      </div>

      {/* Footer Area: Meta Badges + Actions */}
      <div className="mt-4 pt-3.5 border-t border-slate-800/80">
        
        {/* Meta badges row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-[11px]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-md bg-slate-950/60 text-slate-400 border border-slate-800/45 flex items-center gap-1 text-[10px]">
              <span className={`w-1.5 h-1.5 rounded-full ${getDifficultyDot(module.difficulty)}`} />
              {module.difficulty || "Standard"}
            </span>

            <span className="px-2 py-0.5 rounded-md bg-slate-950/60 text-slate-400 border border-slate-800/45 flex items-center gap-1 text-[10px]">
              <Clock size={10} className="text-slate-400" />
              {module.estimatedHours} hrs
            </span>
          </div>

          {topicsCount > 0 && (
            <span className="text-slate-500 text-[10px]">
              {topicsCount} {topicsCount === 1 ? "topic" : "topics"}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {isLocked ? (
            <Link
              to="/login"
              className="flex-1 py-1.5 px-3 rounded-lg bg-slate-800/70 hover:bg-slate-800 text-slate-300 border border-slate-700/50 text-xs font-medium text-center transition flex items-center justify-center gap-1.5"
            >
              <Lock size={12} /> Unlock Module
            </Link>
          ) : (
            <Link
              to={`/${roadmapFolder}/module/${module.slug}`}
              onClick={onRecordVisit}
              className={`group flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold text-center transition-all flex items-center justify-center gap-1.5 ${
                isCompleted
                  ? "bg-slate-800/60 hover:bg-slate-800 text-slate-300 border border-slate-700/45 hover:text-white"
                  : "bg-slate-800/70 hover:bg-slate-700/80 text-slate-200 hover:text-white border border-slate-700/45 shadow-sm"
              }`}
            >
              <span>Explore Module</span>
              <ArrowRight size={13} className="text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-transform" />
            </Link>
          )}

          <button
            onClick={onToggleComplete}
            title={isCompleted ? "Mark incomplete" : "Mark completed"}
            className={`p-1.5 rounded-lg border text-xs transition flex items-center justify-center shrink-0 ${
              isCompleted
                ? "border-slate-700/50 bg-slate-800/70 text-emerald-400 hover:bg-slate-800"
                : "border-slate-800/55 bg-slate-950/60 text-slate-500 hover:border-slate-700/60 hover:text-slate-300"
            }`}
          >
            {isCompleted ? <CheckCircle2 size={15} /> : <Circle size={15} />}
          </button>
        </div>

      </div>

    </div>
  );
}
// ============================================================================
// AuthNavBar.jsx - Next-Level Ultra-Modern Authenticated Navigation Bar
// ============================================================================

import React, { useState, useRef, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import userService from "../services/userService";
import cnat from "../assets/cnat.png";

const AuthNavBar = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Desktop active dropdown state: null | 'master' | 'tools' | 'tutorials' | 'profile'
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Mobile menu states
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState("all"); // 'all' | 'master' | 'tools' | 'tutorials'
  const [mobileActiveAccordion, setMobileActiveAccordion] = useState("master");
  const [mobileSearchQuery, setMobileSearchQuery] = useState("");
  const [mobileTutorialCategory, setMobileTutorialCategory] = useState("all");

  // Global Command Palette / Search Modal
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSearchIndex, setSelectedSearchIndex] = useState(0);

  // Tutorials Dropdown in-menu filter (desktop)
  const [tutorialCategoryFilter, setTutorialCategoryFilter] = useState("all");
  const [tutorialDropdownSearch, setTutorialDropdownSearch] = useState("");

  // Refs for click outside
  const navContainerRef = useRef(null);
  const searchInputRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // Helper to safely parse user role
  const resolveRole = (parsed) => {
    if (!parsed) return "Administrator";
    return (
      parsed.role ||
      parsed.roleName ||
      parsed.userTypeName ||
      parsed.userType?.userTypeName ||
      parsed.user_type_name ||
      parsed.user_type ||
      (parsed.student_id || parsed.studentId || parsed.student ? "Student" : "") ||
      (parsed.employee_id || parsed.employeeId || parsed.employee ? "Staff" : "") ||
      "User"
    );
  };

  // Safely parse user from localStorage with reactive state
  const [user, setUser] = useState(() => {
    try {
      const rawUser = localStorage.getItem("user");
      if (!rawUser) return { name: "Faculty Admin", email: "admin@coderaccotax.in", role: "Administrator", avatar: "" };
      if (typeof rawUser === "string" && (rawUser.startsWith("{") || rawUser.startsWith("["))) {
        const parsed = JSON.parse(rawUser);
        const avatar = userService.getUserAvatar(parsed);
        return {
          name: parsed.name || parsed.username || parsed.fullName || "Faculty Admin",
          email: parsed.email || "admin@coderaccotax.in",
          avatar: avatar,
          profilePicture: avatar,
          ...parsed,
          role: resolveRole(parsed),
        };
      }
      return { name: rawUser, email: "admin@coderaccotax.in", role: "Administrator", avatar: "" };
    } catch {
      return { name: "Faculty Admin", email: "admin@coderaccotax.in", role: "Administrator", avatar: "" };
    }
  });

  const [impersonationStatus, setImpersonationStatus] = useState(() => userService.getImpersonationStatus());

  useEffect(() => {
    const handleAuthChange = () => {
      try {
        const rawUser = localStorage.getItem("user");
        if (rawUser && (rawUser.startsWith("{") || rawUser.startsWith("["))) {
          const parsed = JSON.parse(rawUser);
          const avatar = userService.getUserAvatar(parsed);
          setUser({
            name: parsed.name || parsed.username || parsed.fullName || "Faculty Admin",
            email: parsed.email || "admin@coderaccotax.in",
            avatar: avatar,
            profilePicture: avatar,
            ...parsed,
            role: resolveRole(parsed),
          });
        }
        setImpersonationStatus(userService.getImpersonationStatus());
      } catch (err) {
        void err;
      }
    };

    window.addEventListener("storage", handleAuthChange);
    window.addEventListener("authChanged", handleAuthChange);
    return () => {
      window.removeEventListener("storage", handleAuthChange);
      window.removeEventListener("authChanged", handleAuthChange);
    };
  }, []);

  // Proactively hydrate student details (e.g. gender_id) if missing - at most once
  const hydrationAttemptedRef = useRef(false);

  useEffect(() => {
    let active = true;
    if (hydrationAttemptedRef.current) return;

    if (
      user &&
      (user.student_id || user.studentId || user.role === "Student" || String(user.userName || "").toUpperCase().startsWith("CNAT-")) &&
      (user.gender_id === undefined || user.gender_id === null)
    ) {
      hydrationAttemptedRef.current = true;
      userService.hydrateUserProfile(user).then((enriched) => {
        if (active && enriched && enriched.gender_id !== undefined) {
          setUser((prev) => ({ ...prev, ...enriched }));
        }
      }).catch(() => {});
    }
    return () => {
      active = false;
    };
  }, [user?.id, user?.userId, user?.userName, user?.student_id]);

  const userAvatar = userService.getUserAvatar(user);

  const isDev = Boolean(import.meta.env?.DEV);
  const isAdmin = useMemo(() => {
    if (!user) return false;
    const role = (
      user.role ||
      user.roleName ||
      user.userTypeName ||
      user.userType?.userTypeName ||
      user.user_type_name ||
      user.user_type ||
      ""
    ).toLowerCase();
    return ["admin", "developer", "owner", "superadmin", "super admin", "administrator"].some((r) =>
      role.includes(r)
    );
  }, [user]);

  const isManagerOrAdmin = useMemo(() => {
    if (!user) return false;
    const role = (
      user.role ||
      user.roleName ||
      user.userTypeName ||
      user.userType?.userTypeName ||
      user.user_type_name ||
      user.user_type ||
      ""
    ).toLowerCase();
    return ["admin", "developer", "owner", "manager", "superadmin", "administrator"].some((r) =>
      role.includes(r)
    );
  }, [user]);

  // Check if current user is an enrolled student
  const isStudent = useMemo(() => {
    if (!user) return false;
    const role = (
      user.role ||
      user.roleName ||
      user.userTypeName ||
      user.userType?.userTypeName ||
      user.user_type_name ||
      user.user_type ||
      ""
    ).trim().toLowerCase();

    return (
      role.includes("student") ||
      Boolean(user.student_id || user.studentId || user.student || user.student_ID) ||
      Number(user.user_type_id || user.userTypeId) === 8 ||
      Number(user.user_type_id || user.userTypeId) === 5 ||
      Number(user.user_type_id || user.userTypeId) === 3 ||
      String(user.userName || user.email || "").toUpperCase().startsWith("CNAT-")
    );
  }, [user]);

  // Check if current user is female (across student, employee, or user object)
  const isFemale = useMemo(() => {
    if (!user) return false;

    const genderId =
      user?.gender_id ??
      user?.genderId ??
      user?.gender_ID ??
      user?.gender?.id ??
      user?.gender?.gender_id ??
      user?.gender?.genderId ??
      user?.student?.gender_id ??
      user?.student?.genderId ??
      user?.student?.gender_ID ??
      user?.student?.gender?.id ??
      user?.student?.gender?.gender_id ??
      user?.student?.gender?.genderId ??
      user?.employee?.gender_id ??
      user?.employee?.genderId ??
      null;

    if (genderId !== null && genderId !== undefined && genderId !== "") {
      const gNum = Number(genderId);
      if (gNum === 2) return true;
      if (gNum === 1) return false;
    }

    const genderStr = (
      (typeof user?.gender === "string" ? user.gender : user?.gender?.genderName || user?.gender?.name || "") ||
      user?.genderName ||
      user?.gender_name ||
      (typeof user?.student?.gender === "string" ? user.student.gender : user?.student?.gender?.genderName || user?.student?.gender?.name || "") ||
      user?.student?.genderName ||
      user?.student?.gender_name ||
      (typeof user?.employee?.gender === "string" ? user.employee.gender : user?.employee?.gender?.genderName || user?.employee?.gender?.name || "") ||
      user?.employee?.genderName ||
      ""
    ).trim().toLowerCase();

    return genderStr.includes("female") || genderStr === "f" || genderStr === "woman" || genderStr === "girl";
  }, [user]);

  // Check if user is a female student
  const isFemaleStudent = useMemo(() => {
    return isStudent && isFemale;
  }, [isStudent, isFemale]);

  // Check if current user can access Menstrual Cycle Calendar: Female Student OR Admin (any gender)
  const canAccessMenstrualCalendar = useMemo(() => {
    return isFemaleStudent || isAdmin;
  }, [isAdmin, isFemaleStudent]);

  // Get user initials for avatar
  const userInitials = useMemo(() => {
    if (!user?.name) return "AD";
    const parts = user.name.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return user.name.substring(0, 2).toUpperCase();
  }, [user]);

  // Master Items Grouped into 4 Clean Operational Categories
  const masterGroups = useMemo(() => [
    {
      id: "students",
      title: "Students & Admissions",
      icon: "bi-mortarboard-fill",
      accent: "sky",
      headerColor: "text-sky-400 bg-sky-500/10 border-sky-500/30",
      items: [
        {
          to: "/admin/students",
          label: "Students Directory",
          desc: "Search, filter & view all student profiles",
          icon: "bi-people-fill",
          badge: "Step 1",
          badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
        },
        {
          to: "/admission",
          label: "Course Admission",
          desc: "Enroll student & assign course fee schedule",
          icon: "bi-mortarboard-fill",
          badge: "Step 2",
          badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
        },
        ...(isManagerOrAdmin
          ? [
              {
                to: "/payments",
                label: "Fee Collection & Dues",
                desc: "Collect fee vouchers, ledger & dues summary",
                icon: "bi-receipt-cutoff",
                badge: "Step 3",
                badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
              },
            ]
          : []),
        {
          to: "/student-course-qr",
          label: "Student Fee QR Studio",
          desc: "Custom fee amount, student details & UPI QR",
          icon: "bi-qr-code-scan",
          badge: "Fee QR",
          badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/30",
        },
        {
          to: "/students/admission-form",
          label: "Print Admission Form",
          desc: "Official printable A4 admission form",
          icon: "bi-printer-fill",
          badge: "A4 Form",
          badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
        },
        ...(isManagerOrAdmin
          ? [
              {
                to: "/students/student-admission",
                label: "All-in-One Admission",
                desc: "Quick register student, course enrollment & fee",
                icon: "bi-person-badge-fill",
                badge: "Fast Track",
                badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
              },
            ]
          : []),
        {
          to: "/students/add",
          label: "Quick Student Register",
          desc: "Simple student registration form",
          icon: "bi-person-plus-fill",
        },
      ],
    },
    {
      id: "academics",
      title: "Academics & Examination",
      icon: "bi-book-half",
      accent: "indigo",
      headerColor: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30",
      items: [
        {
          to: "/admin/courses",
          label: "Courses Master",
          desc: "Curriculums, duration & pricing rules",
          icon: "bi-collection-fill",
          badge: "Curriculum",
          badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
        },
        {
          to: "/results",
          label: "Exam Results & Marks",
          desc: "Record marks, viva & publish final grades",
          icon: "bi-bar-chart-steps",
          badge: "Step 4",
          badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
        },
        {
          to: "/questions",
          label: "Question Bank & MCQs",
          desc: "Manage questions, tests, options & solutions",
          icon: "bi-question-diamond-fill",
          badge: "New",
          badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
        },
        {
          to: "/subjects",
          label: "Curriculum & Subjects",
          desc: "Subject syllabus, modules, chapters & topics",
          icon: "bi-journals",
        },
        {
          to: "/teachers",
          label: "Faculty & Teachers",
          desc: "Instructor profiles, subjects & allocations",
          icon: "bi-person-workspace",
        },
      ],
    },
    {
      id: "certificates",
      title: "Certificates & Verification",
      icon: "bi-award-fill",
      accent: "amber",
      headerColor: "text-amber-400 bg-amber-500/10 border-amber-500/30",
      items: [
        {
          to: "/certificates/issue",
          label: "Issue Certificate",
          desc: "Step-by-step certificate issuance wizard",
          icon: "bi-award-fill",
          badge: "Step 5",
          badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
        },
        {
          to: "/admin/certificates",
          label: "Certificates Register",
          desc: "Audit register, search, export & print records",
          icon: "bi-patch-check-fill",
          badge: "Audit",
          badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
        },
        {
          to: "/certificates",
          label: "Verify Credentials",
          desc: "Scan QR or verify credential authenticity",
          icon: "bi-shield-check",
          badge: "Public",
          badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
        },
        {
          to: "/certificate",
          label: "Custom Certificate Studio",
          desc: "Manual designer & template customization",
          icon: "bi-file-earmark-medical-fill",
          badge: "Custom",
          badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
        },
      ],
    },
    {
      id: "administration",
      title: "Administration & System",
      icon: "bi-shield-lock-fill",
      accent: "rose",
      headerColor: "text-rose-400 bg-rose-500/10 border-rose-500/30",
      items: [
        {
          to: "/admin",
          label: "Admin Command Center",
          desc: "Executive dashboard, quick tools & key metrics",
          icon: "bi-shield-lock-fill",
          badge: "HQ",
          badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30",
        },
        ...(isAdmin
          ? [
              {
                to: "/admin/course-fees",
                label: "Course Fees Manager",
                desc: "Configure course fees, lump-sum & monthly schemes",
                icon: "bi-currency-rupee",
                badge: "Fee Setup",
                badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
              },
              {
                to: "/admin/users",
                label: "User & Role Directory",
                desc: "Manage faculty, staff & administrative logins",
                icon: "bi-people-fill",
                badge: "Staff",
                badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
              },
              {
                to: "/users/add",
                label: "Register New User",
                desc: "Create staff credentials, passwords & roles",
                icon: "bi-person-plus-fill",
                badge: "Add User",
                badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
              },
              {
                to: "/admin/backups",
                label: "Database Backups",
                desc: "Create, download & manage MySQL dumps",
                icon: "bi-database-fill-down",
                badge: "DBA",
                badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/30",
              },
            ]
          : []),
        {
          to: "/settings",
          label: "System Settings",
          desc: "Global portal preferences & configurations",
          icon: "bi-gear-fill",
          badge: "Config",
          badgeColor: "bg-slate-700/50 text-slate-300 border-slate-600/50",
        },
      ],
    },
  ], [isAdmin, isManagerOrAdmin]);

  // Tools Items Grouped
  const toolsGroups = useMemo(() => [
    {
      id: "compilers",
      title: "Compilers & Editors",
      icon: "bi-code-square",
      color: "from-cyan-500/20 to-blue-500/10 text-cyan-400 border-cyan-500/30",
      items: [
        {
          to: "/python-play",
          label: "Python Playground",
          desc: "Interactive in-browser Python 3 execution",
          icon: "bi-filetype-py",
          tag: "Pyodide",
        },
        {
          to: "/play",
          label: "JavaScript Editor",
          desc: "Live HTML, CSS & JavaScript sandbox",
          icon: "bi-filetype-js",
          tag: "Live",
        },
        {
          to: "/vscode",
          label: "Web VS Code Guide",
          desc: "Cloud coding environment & cheatsheet",
          icon: "bi-window-desktop",
          tag: "IDE",
        },
        {
          to: "/tools/wampserver-guide",
          label: "WampServer & VC++ Guide",
          desc: "Bilingual step-by-step WAMP 3.4.0 & VC++ installer guide",
          icon: "bi-server",
          tag: "Guide",
        },
        {
          to: "/whiteBoard",
          label: "Smart Whiteboard",
          desc: "Interactive canvas for diagrams & notes",
          icon: "bi-easel2-fill",
          tag: "Canvas",
        },
      ],
    },
    {
      id: "visualizers",
      title: "Data Structure Visualizers",
      icon: "bi-diagram-3-fill",
      color: "from-purple-500/20 to-pink-500/10 text-purple-400 border-purple-500/30",
      items: [
        {
          to: "/LinkedListVisualizer",
          label: "Linked List Visualizer",
          desc: "Step-by-step singly linked list animation",
          icon: "bi-diagram-3",
          tag: "DSA",
        },
        {
          to: "/DoublyLinkedListVisualizer",
          label: "Doubly Linked List",
          desc: "Bidirectional pointer operations live",
          icon: "bi-arrow-left-right",
          tag: "DSA",
        },
        {
          to: "/BinaryTreeVisualizer",
          label: "Binary Tree Visualizer",
          desc: "BST insertions, deletions & traversals",
          icon: "bi-diagram-2-fill",
          tag: "DSA",
        },
        {
          to: "/AvlTreeVisualizer",
          label: "AVL Tree Visualizer",
          desc: "Self-balancing binary search trees",
          icon: "bi-share-fill",
          tag: "DSA",
        },
        {
          to: "/GraphVisualizer",
          label: "Graph Visualizer",
          desc: "BFS, DFS, Dijkstra & Cycle Detection animations",
          icon: "bi-diagram-3-fill",
          tag: "DSA",
        },
        {
          to: "/HashVisualizer",
          label: "Hash Table Visualizer",
          desc: "Chaining, Probing, Load Factors & Rehash animations",
          icon: "bi-grid-3x3-gap-fill",
          tag: "DSA",
        },
        {
          to: "/tools/sorting-visualizer",
          label: "Sorting Visualizer",
          desc: "Step-by-step array sorting animations",
          icon: "bi-bar-chart-steps",
          tag: "Visualizer",
        },
        {
          to: "/tools/pancake-sort",
          label: "Pancake Sort Visualizer",
          desc: "Interactive spatula prefix-reversal stack sorting with rules & manual practice",
          icon: "bi-layers-fill",
          tag: "Sorting",
        },
        {
          to: "/tools/tower-of-hanoi",
          label: "Tower of Hanoi Visualizer",
          desc: "Interactive recursion stack, 2^n - 1 step solver & manual disk play with Golden Size Rule",
          icon: "bi-stack",
          tag: "Recursion",
        },
        {
          to: "/tools/graph-algorithm-visualizer",
          label: "Graph Algorithm Studio",
          desc: "8 Graph algorithms (BFS, DFS, Dijkstra, Bellman-Ford, Kruskal, Prim, Topo, Bipartite) with rules",
          icon: "bi-diagram-3-fill",
          tag: "Algorithms",
        },
        {
          to: "/tools/time-complexity-visualizer",
          label: "Time Complexity Visualiser",
          desc: "Animate loop grids, recursion trees, Big-O curves & speed races",
          icon: "bi-activity",
          tag: "Visualiser",
        },
        {
          to: "/tools/time-complexity-calculator",
          label: "Time Complexity Calculator",
          desc: "Paste any C/Java/JS/Python code or recurrence to calculate Big-O step-by-step",
          icon: "bi-cpu-fill",
          tag: "Step Solver",
        },
        {
          to: "/tools/big-o-calculator",
          label: "Big-O Calculator",
          desc: "Step count & asymptotic profiler",
          icon: "bi-calculator-fill",
          tag: "Profiler",
        },
      ],
    },
    {
      id: "media",
      title: "Media & Utilities",
      icon: "bi-lightning-charge-fill",
      color: "from-emerald-500/20 to-teal-500/10 text-emerald-400 border-emerald-500/30",
      items: [
        {
          to: "/tools/screen-recorder",
          label: "CNAT Screen Recorder",
          desc: "Download Windows screen & audio recorder software (.EXE)",
          icon: "bi-camera-video-fill",
          tag: "Desktop App",
        },
        {
          to: "/tools/lan-drive-explorer",
          label: "LAN Drive Explorer",
          desc: "Download LAN Drive Explorer (.RAR archive) & setup guide",
          icon: "bi-hdd-network-fill",
          tag: "Network Tool",
        },
        {
          to: "/tools/image-compressor",
          label: "Image Compressor & Resizer",
          desc: "Compress pictures to desired size (KB/MB) & resolution",
          icon: "bi-file-earmark-image",
          tag: "Optimizer",
        },
        {
          to: "/tools/audioextract",
          label: "Audio Extractor",
          desc: "Extract MP3/WAV tracks from video files",
          icon: "bi-soundwave",
          tag: "Utility",
        },
        {
          to: "/qrcode",
          label: "QR Code Generator",
          desc: "Instant dynamic QR generator & scanner",
          icon: "bi-qr-code-scan",
          tag: "Utility",
        },
        {
          to: "/student-course-qr",
          label: "Student Course & Fee QR",
          desc: "Custom student fee QR & WhatsApp advice",
          icon: "bi-qr-code",
          tag: "Finance",
        },
        {
          to: "/icons",
          label: "Developer Icons",
          desc: "Searchable icon cheatsheet & glyphs",
          icon: "bi-grid-1x2-fill",
          tag: "Assets",
        },
      ],
    },
    {
      id: "learning_health",
      title: "Skills & Health Tools",
      icon: "bi-heart-pulse-fill",
      color: "from-rose-500/20 to-pink-500/10 text-rose-400 border-rose-500/30",
      items: [
        {
          to: "/tools/type-test",
          label: "Typing Speed Test",
          desc: "Measure WPM & accuracy in real time",
          icon: "bi-keyboard-fill",
          tag: "Speed",
        },
        {
          to: "/tools/typing-learn",
          label: "Typing Learn Tutor",
          desc: "Touch typing lessons & muscle memory",
          icon: "bi-pencil-square",
          tag: "Practice",
        },
        {
          to: "/tools/json-formatter",
          label: "JSON Formatter",
          desc: "Format, minify & validate JSON data",
          icon: "bi-filetype-json",
          tag: "Formatter",
        },
        ...(canAccessMenstrualCalendar
          ? [
              {
                to: "/menstrual-calendar",
                label: "Menstrual Cycle Calendar",
                desc: "Track cycles, ovulation & fertile windows",
                icon: "bi-calendar-heart-fill",
                tag: "Health Tool",
              },
            ]
          : []),
      ],
    },
  ], [canAccessMenstrualCalendar]);


  // Tutorials & Roadmaps Items with Categories
  const tutorialsCategories = [
    { id: "all", label: "All Roadmaps", icon: "bi-grid-fill" },
    { id: "programming", label: "Programming", icon: "bi-cpu-fill" },
    { id: "web", label: "Web & Systems", icon: "bi-globe2" },
    { id: "school", label: "School Boards", icon: "bi-mortarboard-fill" },
    { id: "business", label: "Accounts & Data", icon: "bi-briefcase-fill" },
  ];

  const tutorialsItems = useMemo(() => [
    // Programming
    { to: "/javascript/roadmap", label: "JavaScript Roadmap", icon: "bi-filetype-js", category: "programming", color: "text-amber-400 bg-amber-400/10 border-amber-400/20", badge: "Hot", desc: "Core JavaScript, ES6+, Async & DOM" },
    { to: "/python/roadmap", label: "Python Roadmap", icon: "bi-filetype-py", category: "programming", color: "text-sky-400 bg-sky-400/10 border-sky-400/20", badge: "Popular", desc: "Python 3 basics to advanced algorithms" },
    { to: "/machine-learning/roadmap", label: "Machine Learning", icon: "bi-cpu", category: "programming", color: "text-fuchsia-400 bg-fuchsia-400/10 border-fuchsia-400/20", badge: "AI / ML", desc: "Supervised, unsupervised, regression, classification & neural models" },
    { to: "/c-language/roadmap", label: "C Programming", icon: "bi-filetype-c", category: "programming", color: "text-blue-400 bg-blue-400/10 border-blue-400/20", desc: "Foundational procedural programming & memory" },
    { to: "/dsa/roadmap", label: "Data Structures & Algorithms (C)", icon: "bi-diagram-3-fill", category: "programming", color: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20", badge: "New / DSA", desc: "Data structures, algorithms & Big-O in C" },
    { to: "/gate/roadmap", label: "GATE CSE 2027 Question Bank", icon: "bi-award-fill", category: "programming", color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20", badge: "GATE CSE", desc: "C Programming priority sets & all GATE CS syllabi (MCQ/MSQ/NAT)" },
    { to: "/java-core/roadmap", label: "Core Java Roadmap", icon: "bi-cpu", category: "programming", color: "text-orange-400 bg-orange-400/10 border-orange-400/20", badge: "Essential", desc: "OOP, Collections, Multithreading & JVM" },
    { to: "/unix/roadmap", label: "UNIX & Shell", icon: "bi-terminal", category: "programming", color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20", desc: "Linux commands, pipelines & bash scripting" },
    { to: "/computer-architecture/roadmap", label: "Computer Architecture", icon: "bi-motherboard", category: "programming", color: "text-indigo-400 bg-indigo-400/10 border-indigo-400/20", desc: "CPU design, logic gates & memory hierarchies" },

    // Web & Systems
    { to: "/react/roadmap", label: "React Roadmap", icon: "bi-code-slash", category: "web", color: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20", badge: "Frontend", desc: "Hooks, state management & SPAs" },
    { to: "/css/roadmap", label: "Modern CSS & Tailwind", icon: "bi-filetype-css", category: "web", color: "text-sky-400 bg-sky-400/10 border-sky-400/20", desc: "Flexbox, CSS Grid, Responsive & TailwindCSS" },
    { to: "/java-web/roadmap", label: "Java Web & Servlets", icon: "bi-globe", category: "web", color: "text-rose-400 bg-rose-400/10 border-rose-400/20", desc: "Servlets, JSP, JDBC & Web APIs" },
    { to: "/rdbms-mysql/roadmap", label: "RDBMS MySQL", icon: "bi-database", category: "web", color: "text-teal-400 bg-teal-400/10 border-teal-400/20", desc: "Relational database schema, SQL & queries" },
    { to: "/network/roadmap", label: "Computer Networks", icon: "bi-diagram-3", category: "web", color: "text-violet-400 bg-violet-400/10 border-violet-400/20", desc: "OSI Model, TCP/IP, DNS, HTTP & security" },
    { to: "/cyber-security/roadmap", label: "Cyber Security", icon: "bi-shield-lock", category: "web", color: "text-red-400 bg-red-400/10 border-red-400/20", desc: "Ethical hacking, encryption & defenses" },
    { to: "/quantitative-analysis/roadmap", label: "Quantitative Analysis", icon: "bi-graph-up-arrow", category: "web", color: "text-purple-400 bg-purple-400/10 border-purple-400/20", desc: "Math, statistics & aptitude problem solving" },
    ...(isDev ? [{ to: "/node/roadmap", label: "Node.js Roadmap", icon: "bi-hdd-network", category: "web", color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20", badge: "Dev", desc: "Backend runtime, Express & REST APIs" }] : []),

    // School Boards
    { to: "/icse-java-ix/roadmap", label: "ICSE Class 9 Java", icon: "bi-journal-code", category: "school", color: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20", badge: "Class IX", desc: "Complete ICSE 9 syllabus with code samples" },
    { to: "/icse-java-x/roadmap", label: "ICSE Class 10 Java", icon: "bi-journal-code", category: "school", color: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20", badge: "Class X", desc: "Board exam preparation & Java mastery" },
    { to: "/isc-11/roadmap", label: "ISC 11 Computer Sc.", icon: "bi-journal-richtext", category: "school", color: "text-pink-400 bg-pink-400/10 border-pink-400/20", badge: "Class 11", desc: "Boolean algebra, arrays & recursion" },
    { to: "/isc-12/roadmap", label: "ISC 12 Computer Sc.", icon: "bi-journal-richtext", category: "school", color: "text-pink-400 bg-pink-400/10 border-pink-400/20", badge: "Class 12", desc: "Data structures, algorithms & board prep" },
    { to: "/cbse-class-11-computer-science-083/roadmap", label: "CBSE Class 11 CS (083)", icon: "bi-filetype-py", category: "school", color: "text-blue-400 bg-blue-400/10 border-blue-400/20", badge: "Code 083", desc: "Python, Computer Systems, Boolean Logic & SLE" },
    { to: "/cbse-class-12-computer-science-083/roadmap", label: "CBSE Class 12 CS (083)", icon: "bi-filetype-py", category: "school", color: "text-sky-400 bg-sky-400/10 border-sky-400/20", badge: "Code 083", desc: "Python, File Handling, Stack, Networks & SQL" },
    { to: "/information-technology-802/roadmap", label: "CBSE IT (802) Class 11-12", icon: "bi-laptop", category: "school", color: "text-indigo-400 bg-indigo-400/10 border-indigo-400/20", badge: "Code 802", desc: "RDBMS, Java, Swing GUI, JDBC, Web Apps & Projects" },
    { to: "/english-grammar/roadmap", label: "English Grammar", icon: "bi-book", category: "school", color: "text-teal-400 bg-teal-400/10 border-teal-400/20", badge: "Master", desc: "Foundations, concord, tenses, voice, speech & composition" },
    { to: "/general/roadmap", label: "General Computing", icon: "bi-files", category: "school", color: "text-slate-400 bg-slate-400/10 border-slate-400/20", desc: "Fundamental digital literacy & theory" },

    // Business & Data
    { to: "/tally/roadmap", label: "Tally Prime & GST", icon: "bi-calculator", category: "business", color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20", badge: "Accounting", desc: "GST invoicing, vouchers & balance sheets" },
    { to: "/excel/roadmap", label: "Advanced Excel", icon: "bi-file-spreadsheet", category: "business", color: "text-green-400 bg-green-400/10 border-green-400/20", badge: "Analytics", desc: "VLOOKUP, Pivot Tables, Formulas & VBA" },
    { to: "/git/roadmap", label: "Git & Version Control", icon: "bi-git", category: "business", color: "text-orange-400 bg-orange-400/10 border-orange-400/20", desc: "Commits, branches, merging & GitHub" },
  ], [isDev]);

  // Filtered tutorials for desktop mega menu
  const filteredTutorials = useMemo(() => {
    return tutorialsItems.filter((item) => {
      const matchCat = tutorialCategoryFilter === "all" || item.category === tutorialCategoryFilter;
      const matchSearch = !tutorialDropdownSearch || item.label.toLowerCase().includes(tutorialDropdownSearch.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [tutorialsItems, tutorialCategoryFilter, tutorialDropdownSearch]);

  // Filtered tutorials for mobile drawer
  const mobileFilteredTutorials = useMemo(() => {
    return tutorialsItems.filter((item) => {
      const matchCat = mobileTutorialCategory === "all" || item.category === mobileTutorialCategory;
      const matchSearch = !mobileSearchQuery || item.label.toLowerCase().includes(mobileSearchQuery.toLowerCase()) || (item.desc && item.desc.toLowerCase().includes(mobileSearchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });
  }, [tutorialsItems, mobileTutorialCategory, mobileSearchQuery]);

  // Flat Search Index for Command Palette / Quick Search Modal
  const globalSearchIndex = useMemo(() => {
    const list = [
      ...(!isStudent
        ? [
            {
              to: "/dashboard",
              label: "Dashboard Overview",
              group: "GENERAL",
              desc: "Live metrics, student stats & quick operations",
              icon: "bi-speedometer2",
            },
          ]
        : []),
      { to: "/profile", label: "My Profile & Account", group: "GENERAL", desc: "Manage profile, credentials and authentication", icon: "bi-person-circle" },
      { to: "/settings", label: "System & Theme Settings", group: "GENERAL", desc: "Configure application preferences & dark mode", icon: "bi-gear-fill" },
    ];

    // Add all master items only if NOT a student
    if (!isStudent) {
      masterGroups.forEach((g) => {
        g.items.forEach((item) => {
          list.push({
            to: item.to,
            label: item.label,
            group: "MASTER",
            desc: item.desc,
            icon: item.icon,
          });
        });
      });
    }

    // Add all tool items
    toolsGroups.forEach((g) => {
      g.items.forEach((item) => {
        list.push({
          to: item.to,
          label: item.label,
          group: "TOOLS",
          desc: item.desc,
          icon: item.icon,
        });
      });
    });

    // Add all tutorial items
    tutorialsItems.forEach((item) => {
      list.push({
        to: item.to,
        label: item.label,
        group: "ROADMAP",
        desc: item.desc || `Interactive roadmap for ${item.label}`,
        icon: item.icon,
      });
    });

    return list;
  }, [isStudent, masterGroups, toolsGroups, tutorialsItems]);

  // Results of Command Palette
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return globalSearchIndex.slice(0, 8);
    const q = searchQuery.toLowerCase();
    return globalSearchIndex.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.desc && item.desc.toLowerCase().includes(q))
    ).slice(0, 10);
  }, [globalSearchIndex, searchQuery]);

  // Mobile filtered instant search
  const mobileFilteredSearchResults = useMemo(() => {
    if (!mobileSearchQuery.trim()) return [];
    const q = mobileSearchQuery.toLowerCase();
    return globalSearchIndex.filter((item) =>
      item.label.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q) ||
      (item.desc && item.desc.toLowerCase().includes(q))
    ).slice(0, 12);
  }, [globalSearchIndex, mobileSearchQuery]);

  // Close menus
  const closeAllDropdowns = () => {
    setActiveDropdown(null);
  };

  const closeEverything = () => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    setSearchModalOpen(false);
    setSearchQuery("");
    setMobileSearchQuery("");
    setTutorialDropdownSearch("");
  };

  // Toggle Dropdown helper
  const toggleDropdown = (name) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navContainerRef.current && !navContainerRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("pointerdown", handleClickOutside);
    return () => document.removeEventListener("pointerdown", handleClickOutside);
  }, []);

  // Keyboard shortcut listener (Escape to close, Ctrl+K / Cmd+K to open search)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
        closeAllDropdowns();
      }
      if (e.key === "Escape") {
        closeEverything();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Autofocus search input when modal opens
  useEffect(() => {
    if (searchModalOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
      setSelectedSearchIndex(0);
    }
  }, [searchModalOpen]);

  // Lock body scroll on mobile menu or search modal open
  useEffect(() => {
    if (mobileMenuOpen || searchModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen, searchModalOpen]);

  // Handle Exit Impersonation (Return to original Admin account)
  const handleExitImpersonation = () => {
    closeEverything();
    try {
      const res = userService.exitImpersonation();
      if (res.success) {
        Swal.fire({
          toast: true,
          position: "top-end",
          icon: "success",
          title: "Returned to Admin Session!",
          text: `Active account restored to ${res.user?.name || "Admin"}.`,
          showConfirmButton: false,
          timer: 1800,
          background: "#0f172a",
          color: "#f8fafc",
        });
        navigate("/admin/users");
      } else {
        Swal.fire({
          icon: "warning",
          title: "Could Not Return to Admin",
          text: res.error || "No active admin session backup found.",
          background: "#0f172a",
          color: "#f8fafc",
        });
      }
    } catch (err) {
      console.error("Exit impersonation error:", err);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    closeEverything();
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("admin_impersonation_backup");
    if (setIsLoggedIn) setIsLoggedIn(false);
    window.dispatchEvent(new Event("storage"));
    window.dispatchEvent(new Event("authChanged"));
    navigate("/login");
  };

  // Helper to check if current route starts with or matches group paths
  const isMasterActive = useMemo(() => {
    const paths = ["/students", "/admission", "/courses", "/subjects", "/teachers", "/results", "/certificates", "/certificate", "/admin", "/backups"];
    return paths.some((p) => location.pathname.startsWith(p));
  }, [location.pathname]);

  const isToolsActive = useMemo(() => {
    const paths = ["/tools", "/screen-recorder", "/lan-drive-explorer", "/python-play", "/play", "/vscode", "/whiteBoard", "/qrcode", "/icons", "/LinkedListVisualizer", "/DoublyLinkedListVisualizer", "/BinaryTreeVisualizer", "/AvlTreeVisualizer", "/GraphVisualizer", "/HashVisualizer", "/HashTableVisualizer", "/wampserver-guide", "/wamp"];
    return paths.some((p) => location.pathname.startsWith(p));
  }, [location.pathname]);


  const isTutorialsActive = useMemo(() => {
    return location.pathname.includes("/roadmap") || location.pathname.includes("/module/") || location.pathname.includes("/topic/");
  }, [location.pathname]);

  return (
    <>
      {/* 👑 ADMIN IMPERSONATION STICKY BANNER */}
      {impersonationStatus.isImpersonating && (
        <div className="print:hidden no-print w-full bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white px-3 sm:px-6 py-2 shadow-2xl border-b border-amber-400/40 sticky top-0 z-[60] flex items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5 min-w-0 font-medium">
            <span className="px-2 py-0.5 rounded-full bg-black/35 border border-white/25 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 flex-shrink-0 shadow-inner">
              <i className="bi bi-shield-shaded text-amber-200"></i>
              Admin Preview
            </span>
            <span className="truncate">
              Logged in as <strong className="text-white underline decoration-amber-300 font-bold">{user?.name}</strong>{" "}
              <span className="opacity-90 font-mono text-xs">({user?.role})</span>
            </span>
          </div>

          <button
            type="button"
            onClick={handleExitImpersonation}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/40 hover:bg-black/70 text-amber-200 hover:text-white font-bold text-xs border border-white/30 hover:border-white shadow transition cursor-pointer flex-shrink-0"
            title="Exit preview and return to Admin account"
          >
            <i className="bi bi-box-arrow-left text-amber-300"></i>
            <span>Return to Admin</span>
            {impersonationStatus.originalAdmin?.name && (
              <span className="hidden md:inline opacity-80 font-normal">
                ({impersonationStatus.originalAdmin.name})
              </span>
            )}
          </button>
        </div>
      )}

      <header
        ref={navContainerRef}
        className="print:hidden no-print w-full bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/60 shadow-sm shadow-black/20 transition-all duration-300 relative select-none"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="w-full flex items-center justify-between h-14">
            
            {/* 1. BRAND & LOGO */}
            <div className="flex items-center gap-2 sm:gap-4 shrink-0">
              <NavLink
                to={isStudent ? "/profile" : "/dashboard"}
                onClick={closeEverything}
                className="flex items-center gap-2.5 group focus:outline-none"
              >
                <div className="relative flex items-center justify-center">
                  <img
                    src={cnat}
                    alt="Coder & AccoTax"
                    className="w-8 h-8 sm:w-8.5 sm:h-8.5 object-contain transform group-hover:scale-105 transition duration-200"
                  />
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm sm:text-base font-bold tracking-tight text-white group-hover:text-sky-300 transition-colors">
                      Coder<span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-300 to-purple-400">&</span>AccoTax
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 tracking-wider uppercase">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Portal
                    </span>
                  </div>
                  <span className="text-[9px] text-slate-400 font-medium uppercase tracking-wider hidden 2xl:block -mt-0.5">
                    Management & Learning Suite
                  </span>
                </div>
              </NavLink>
            </div>

            {/* 2. DESKTOP NAVIGATION TABS */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 text-xs xl:text-sm font-medium">
              
              {/* DASHBOARD LINK (Hidden for students) */}
              {!isStudent && (
                <NavLink
                  to="/dashboard"
                  onClick={closeAllDropdowns}
                  className={({ isActive }) =>
                    `px-2.5 py-1.5 rounded-lg transition-colors duration-150 ${
                      isActive
                        ? "text-sky-400 font-semibold bg-sky-500/10"
                        : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                    }`
                  }
                >
                  Dashboard
                </NavLink>
              )}

              {/* MASTER MEGA MENU (Hidden for students) */}
              {!isStudent && (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => toggleDropdown("master")}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium transition-colors duration-150 cursor-pointer ${
                      activeDropdown === "master" || isMasterActive
                        ? "text-sky-400 font-semibold bg-sky-500/10"
                        : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                    }`}
                    aria-expanded={activeDropdown === "master"}
                  >
                    <span>Master</span>
                    <i
                      className={`bi bi-chevron-down text-[9px] text-slate-400 transition-transform duration-200 ${
                        activeDropdown === "master" ? "rotate-180 text-sky-400" : ""
                      }`}
                    ></i>
                  </button>

                  {/* Master Mega Dropdown Panel */}
                  <AnimatePresence>
                    {activeDropdown === "master" && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        className="fixed left-1/2 -translate-x-1/2 top-[58px] w-[1180px] max-w-[calc(100vw-32px)] bg-slate-900/98 backdrop-blur-2xl border border-slate-800 rounded-2xl shadow-2xl shadow-black/90 p-4 sm:p-5 z-50 ring-1 ring-white/10"
                      >
                        {/* Top Header */}
                        <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3.5 px-1">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse"></span>
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                              Academic &amp; Administrative Master
                            </span>
                            <span className="hidden sm:inline-block text-[11px] text-slate-500 font-medium">
                              • Central Operations &amp; Academic Control
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-sky-400 bg-sky-500/15 px-2.5 py-0.5 rounded-full border border-sky-500/30 font-semibold">
                              4 Core Modules
                            </span>
                            <span className="text-[10px] text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-full border border-slate-700/60 font-medium">
                              Steps 1 - 5 Unified
                            </span>
                          </div>
                        </div>

                        {/* 4-Column Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                          {masterGroups.map((group) => {
                            const iconColor =
                              group.accent === "sky"
                                ? "text-sky-400"
                                : group.accent === "indigo"
                                ? "text-indigo-400"
                                : group.accent === "amber"
                                ? "text-amber-400"
                                : "text-rose-400";

                            const headerBg =
                              group.accent === "sky"
                                ? "bg-sky-500/10 border-sky-500/25 text-sky-300"
                                : group.accent === "indigo"
                                ? "bg-indigo-500/10 border-indigo-500/25 text-indigo-300"
                                : group.accent === "amber"
                                ? "bg-amber-500/10 border-amber-500/25 text-amber-300"
                                : "bg-rose-500/10 border-rose-500/25 text-rose-300";

                            const itemIconColor =
                              group.accent === "sky"
                                ? "text-sky-400 group-hover/item:text-sky-300 group-hover/item:border-sky-500/40"
                                : group.accent === "indigo"
                                ? "text-indigo-400 group-hover/item:text-indigo-300 group-hover/item:border-indigo-500/40"
                                : group.accent === "amber"
                                ? "text-amber-400 group-hover/item:text-amber-300 group-hover/item:border-amber-500/40"
                                : "text-rose-400 group-hover/item:text-rose-300 group-hover/item:border-rose-500/40";

                            const activeClass =
                              group.accent === "sky"
                                ? "bg-sky-500/20 text-sky-200 border-sky-500/30"
                                : group.accent === "indigo"
                                ? "bg-indigo-500/20 text-indigo-200 border-indigo-500/30"
                                : group.accent === "amber"
                                ? "bg-amber-500/20 text-amber-200 border-amber-500/30"
                                : "bg-rose-500/20 text-rose-200 border-rose-500/30";

                            return (
                              <div key={group.id} className="space-y-2 flex flex-col">
                                {/* Category Header */}
                                <div className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold uppercase tracking-wider ${headerBg}`}>
                                  <i className={`bi ${group.icon} ${iconColor} text-xs`}></i>
                                  <span className="truncate">{group.title}</span>
                                </div>

                                {/* Items List */}
                                <div className="space-y-1 flex-1">
                                  {group.items.map((item) => (
                                    <NavLink
                                      key={item.to}
                                      to={item.to}
                                      onClick={closeAllDropdowns}
                                      className={({ isActive }) =>
                                        `group/item flex items-start gap-2.5 p-2 rounded-xl transition-all duration-150 ${
                                          isActive
                                            ? `${activeClass} border`
                                            : "hover:bg-slate-800/80 text-slate-300 hover:text-white border border-transparent hover:border-slate-700/60"
                                        }`
                                      }
                                    >
                                      <div className={`mt-0.5 flex-shrink-0 w-7 h-7 rounded-lg bg-slate-800/90 border border-slate-700/60 flex items-center justify-center ${itemIconColor} group-hover/item:scale-105 transition`}>
                                        <i className={`bi ${item.icon} text-xs`}></i>
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between gap-1.5">
                                          <span className="text-xs font-semibold truncate group-hover/item:text-white transition">
                                            {item.label}
                                          </span>
                                          {item.badge && (
                                            <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold flex-shrink-0 border leading-none ${
                                              item.badgeColor || "bg-sky-500/20 text-sky-400 border-sky-500/30"
                                            }`}>
                                              {item.badge}
                                            </span>
                                          )}
                                        </div>
                                        <p className="text-[10px] text-slate-400 line-clamp-1 group-hover/item:text-slate-300 transition mt-0.5">
                                          {item.desc}
                                        </p>
                                      </div>
                                    </NavLink>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Bottom Banner */}
                        <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 px-2">
                          <span className="flex items-center gap-1.5 text-slate-400">
                            <i className="bi bi-shield-check text-emerald-400"></i>
                            <span className="hidden sm:inline">Operational Flow:</span>
                            <span className="font-mono text-[10px] text-slate-400">
                              Step 1 Directory &rarr; Step 2 Admission &rarr; Step 3 Fees &rarr; Step 4 Exams &rarr; Step 5 Certificate
                            </span>
                          </span>
                          <div className="flex items-center gap-3 ml-auto">
                            <NavLink
                              to="/admin/course-fees"
                              onClick={closeAllDropdowns}
                              className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 hover:underline text-xs"
                            >
                              <i className="bi bi-currency-rupee text-[11px]"></i>
                              <span>Course Fees</span>
                            </NavLink>
                            <span className="text-slate-700">&bull;</span>
                            <NavLink
                              to="/student-course-qr"
                              onClick={closeAllDropdowns}
                              className="text-teal-400 hover:text-teal-300 font-semibold flex items-center gap-1 hover:underline text-xs"
                            >
                              <i className="bi bi-qr-code-scan text-[11px]"></i>
                              <span>Fee QR Studio</span>
                            </NavLink>
                            <span className="text-slate-700">&bull;</span>
                            <NavLink
                              to="/admin"
                              onClick={closeAllDropdowns}
                              className="text-sky-400 hover:text-sky-300 font-semibold flex items-center gap-1 hover:underline text-xs"
                            >
                              <span>Full Admin HQ</span>
                              <i className="bi bi-arrow-right text-[10px]"></i>
                            </NavLink>
                          </div>
                        </div>
                      </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

              {/* TOOLS MEGA MENU */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown("tools")}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium transition-colors duration-150 cursor-pointer ${
                    activeDropdown === "tools" || isToolsActive
                      ? "text-cyan-400 font-semibold bg-cyan-500/10"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                  }`}
                  aria-expanded={activeDropdown === "tools"}
                >
                  <span>Tools</span>
                  <i
                    className={`bi bi-chevron-down text-[9px] text-slate-400 transition-transform duration-200 ${
                      activeDropdown === "tools" ? "rotate-180 text-cyan-400" : ""
                    }`}
                  ></i>
                </button>

                {/* Tools Mega Dropdown Panel */}
                <AnimatePresence>
                  {activeDropdown === "tools" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[800px] bg-slate-900/98 backdrop-blur-2xl border border-slate-800 rounded-2xl shadow-2xl shadow-black/80 p-4 z-50 ring-1 ring-white/10"
                    >
                      {/* Header */}
                      <div className="flex items-center justify-between pb-2.5 border-b border-slate-800 mb-3 px-1">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                          <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                            Interactive Compilers, Visualizers &amp; Academic Tools
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-full border border-slate-700/60">
                          {toolsGroups.reduce((acc, g) => acc + g.items.length, 0)} Utilities Ready
                        </span>
                      </div>

                      {/* 4-Column Grid */}
                      <div className="grid grid-cols-4 gap-3">
                        {toolsGroups.map((group) => (
                          <div key={group.id} className="space-y-1.5">
                            <div className="flex items-center gap-1.5 px-1 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                              <i className={`bi ${group.icon} text-cyan-400`}></i>
                              <span className="truncate">{group.title}</span>
                            </div>

                            <div className="space-y-1">
                              {group.items.map((item) => (
                                <NavLink
                                  key={item.to}
                                  to={item.to}
                                  onClick={closeAllDropdowns}
                                  className={({ isActive }) =>
                                    `group/tool flex items-start gap-2 p-2 rounded-xl transition-all duration-150 ${
                                      isActive
                                        ? "bg-cyan-500/20 text-cyan-200 border border-cyan-500/30"
                                        : "hover:bg-slate-800/80 text-slate-300 hover:text-white border border-transparent"
                                    }`
                                  }
                                >
                                  <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-lg bg-slate-800/90 border border-slate-700/60 flex items-center justify-center text-cyan-400 group-hover/tool:border-cyan-500/40 group-hover/tool:text-cyan-300 group-hover/tool:scale-105 transition">
                                    <i className={`bi ${item.icon} text-xs`}></i>
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between">
                                      <span className="text-[11px] font-semibold truncate group-hover/tool:text-cyan-300 transition">
                                        {item.label}
                                      </span>
                                    </div>
                                    <p className="text-[9px] text-slate-400 line-clamp-1 group-hover/tool:text-slate-300 transition">
                                      {item.desc}
                                    </p>
                                  </div>
                                </NavLink>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Bottom Footer */}
                      <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 px-1">
                        <span className="flex items-center gap-1.5 text-slate-400">
                          <i className="bi bi-cpu text-cyan-400"></i>
                          Live client-side interpreters &amp; data structures
                        </span>
                        <NavLink
                          to="/whiteBoard"
                          onClick={closeAllDropdowns}
                          className="text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-1 hover:underline text-xs"
                        >
                          <i className="bi bi-easel2"></i>
                          <span>Open Whiteboard</span>
                        </NavLink>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* TUTORIALS MEGA MENU */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown("tutorials")}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium transition-colors duration-150 cursor-pointer ${
                    activeDropdown === "tutorials" || isTutorialsActive
                      ? "text-purple-400 font-semibold bg-purple-500/10"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                  }`}
                  aria-expanded={activeDropdown === "tutorials"}
                >
                  <span>Tutorials</span>
                  <i
                    className={`bi bi-chevron-down text-[9px] text-slate-400 transition-transform duration-200 ${
                      activeDropdown === "tutorials" ? "rotate-180 text-purple-400" : ""
                    }`}
                  ></i>
                </button>

                {/* Tutorials Mega Dropdown Panel */}
                <AnimatePresence>
                  {activeDropdown === "tutorials" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className="absolute left-1/2 -translate-x-2/3 top-full mt-2 w-[760px] bg-slate-900/98 backdrop-blur-2xl border border-slate-800 rounded-2xl shadow-2xl shadow-black/80 p-4 z-50 ring-1 ring-white/10"
                    >
                      {/* Top Search & Filter Bar */}
                      <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-800 mb-3">
                        {/* Category filter pills */}
                        <div className="flex items-center gap-1 overflow-x-auto py-0.5">
                          {tutorialsCategories.map((cat) => (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => setTutorialCategoryFilter(cat.id)}
                              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                                tutorialCategoryFilter === cat.id
                                  ? "bg-purple-600 text-white shadow-sm shadow-purple-500/20"
                                  : "text-slate-400 hover:text-white hover:bg-slate-800"
                              }`}
                            >
                              <i className={`bi ${cat.icon} text-[10px]`}></i>
                              <span>{cat.label}</span>
                            </button>
                          ))}
                        </div>

                        {/* Dropdown in-line Search */}
                        <div className="relative w-44 flex-shrink-0">
                          <i className="bi bi-search absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs"></i>
                          <input
                            type="text"
                            value={tutorialDropdownSearch}
                            onChange={(e) => setTutorialDropdownSearch(e.target.value)}
                            placeholder="Filter roadmaps..."
                            className="w-full bg-slate-950/80 border border-slate-800 rounded-lg pl-7 pr-2.5 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/60"
                          />
                        </div>
                      </div>

                      {/* Tutorials Grid */}
                      <div className="max-h-[360px] overflow-y-auto pr-1 grid grid-cols-3 gap-2">
                        {filteredTutorials.length === 0 ? (
                          <div className="col-span-3 py-8 text-center text-slate-500 text-xs">
                            <i className="bi bi-search text-lg block mb-1"></i>
                            No roadmaps matching "{tutorialDropdownSearch}"
                          </div>
                        ) : (
                          filteredTutorials.map((item) => (
                            <NavLink
                              key={item.to}
                              to={item.to}
                              onClick={closeAllDropdowns}
                              className={({ isActive }) =>
                                `group/tut flex items-center justify-between p-2.5 rounded-xl border transition-all duration-150 ${
                                  isActive
                                    ? "bg-purple-500/20 text-purple-200 border-purple-500/30"
                                    : "bg-slate-950/40 hover:bg-slate-800/80 text-slate-300 hover:text-white border-slate-800/60 hover:border-purple-500/30"
                                }`
                              }
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm border ${item.color} group-hover/tut:scale-105 transition`}>
                                  <i className={`bi ${item.icon}`}></i>
                                </div>
                                <span className="text-xs font-semibold truncate group-hover/tut:text-purple-300 transition">
                                  {item.label}
                                </span>
                              </div>
                              {item.badge && (
                                <span className="text-[9px] px-1.5 py-0.2 rounded-md font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 flex-shrink-0">
                                  {item.badge}
                                </span>
                              )}
                            </NavLink>
                          ))
                        )}
                      </div>

                      {/* Bottom Info */}
                      <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 px-1">
                        <span className="flex items-center gap-1.5">
                          <i className="bi bi-patch-check-fill text-purple-400"></i>
                          Complete Step-by-Step Curriculum &amp; Interactive Sandboxes
                        </span>
                        <span className="text-slate-400">
                          Showing {filteredTutorials.length} Roadmaps
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>


            </nav>

            {/* 3. RIGHT CONTROLS: SEARCH SPOTLIGHT, USER PROFILE & LOGOUT */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              
              {/* SPOTLIGHT SEARCH BUTTON */}
              <button
                type="button"
                onClick={() => {
                  setSearchModalOpen(true);
                  closeAllDropdowns();
                }}
                className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800/70 hover:border-slate-700 text-slate-400 hover:text-slate-200 text-xs font-medium transition cursor-pointer"
                title="Search anything (Ctrl+K)"
              >
                <i className="bi bi-search text-xs"></i>
                <span className="hidden xl:inline text-slate-400">Quick Jump...</span>
                <kbd className="inline-flex items-center px-1.5 py-0.2 text-[10px] font-semibold text-slate-400 bg-slate-800 rounded border border-slate-700/60">
                  ⌘K
                </kbd>
              </button>

              {/* USER PROFILE DROPDOWN */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown("profile")}
                  className={`flex items-center gap-2 p-1 sm:px-2.5 sm:py-1 rounded-lg transition cursor-pointer border ${
                    activeDropdown === "profile"
                      ? "bg-slate-800/80 border-slate-700 text-white"
                      : "bg-slate-900/60 hover:bg-slate-800/60 border-slate-800/70 text-slate-300"
                  }`}
                  aria-label="User Account Menu"
                >
                  {/* Avatar with gradient & online dot */}
                  <div className="relative flex items-center justify-center w-7 h-7 sm:w-7.5 sm:h-7.5 rounded-lg bg-gradient-to-tr from-sky-600 via-indigo-600 to-purple-600 text-white font-bold text-xs shadow-sm overflow-hidden">
                    {userAvatar ? (
                      <img
                        src={userAvatar}
                        alt="Avatar"
                        className="w-full h-full object-cover"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                    ) : (
                      userInitials
                    )}
                    <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 border-2 border-slate-950"></span>
                  </div>

                  <div className="hidden sm:flex flex-col text-left leading-tight">
                    <span className="text-xs font-bold text-white max-w-[100px] truncate">
                      {user?.name || "Admin"}
                    </span>
                    <span className="text-[9px] text-sky-400 font-medium capitalize">
                      {user?.role || "Faculty"}
                    </span>
                  </div>

                  <i
                    className={`bi bi-chevron-down text-[9px] text-slate-400 hidden sm:block transition-transform duration-200 ${
                      activeDropdown === "profile" ? "rotate-180" : ""
                    }`}
                  ></i>
                </button>

                {/* User Dropdown Menu */}
                <AnimatePresence>
                  {activeDropdown === "profile" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-64 bg-slate-900/98 backdrop-blur-2xl border border-slate-800 rounded-2xl shadow-2xl p-2 z-50 ring-1 ring-white/10"
                    >
                      {/* User Header Summary */}
                      <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800/80 mb-2">
                        <div className="flex items-center gap-2.5 mb-1.5">
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md overflow-hidden">
                            {userAvatar ? (
                              <img
                                src={userAvatar}
                                alt="Avatar"
                                className="w-full h-full object-cover"
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                              />
                            ) : (
                              userInitials
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-white truncate">
                              {user?.name || "Administrator"}
                            </p>
                            <p className="text-[10px] text-slate-400 truncate">
                              {user?.email || "admin@coderaccotax.in"}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-1.5 border-t border-slate-800/60 text-[10px]">
                          <span className="text-slate-400">Status:</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                            Active Session
                          </span>
                        </div>
                      </div>

                      {/* Links */}
                      <div className="space-y-0.5">
                        {impersonationStatus.isImpersonating && (
                          <button
                            type="button"
                            onClick={() => {
                              closeAllDropdowns();
                              handleExitImpersonation();
                            }}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold bg-amber-500/20 text-amber-200 border border-amber-500/40 hover:bg-amber-500/30 transition cursor-pointer mb-1 shadow-sm"
                          >
                            <span className="flex items-center gap-2">
                              <i className="bi bi-shield-shaded text-amber-400"></i>
                              <span>Return to Admin</span>
                            </span>
                            <i className="bi bi-box-arrow-left text-xs"></i>
                          </button>
                        )}
                        {!isStudent && (
                          <NavLink
                            to="/dashboard"
                            onClick={closeAllDropdowns}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition"
                          >
                            <i className="bi bi-speedometer2 text-sky-400 text-sm"></i>
                            <span>Dashboard Overview</span>
                          </NavLink>
                        )}
                        <NavLink
                          to="/profile"
                          onClick={closeAllDropdowns}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition"
                        >
                          <i className="bi bi-person text-indigo-400 text-sm"></i>
                          <span>My Profile</span>
                        </NavLink>
                        <NavLink
                          to="/settings"
                          onClick={closeAllDropdowns}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition"
                        >
                          <i className="bi bi-gear text-purple-400 text-sm"></i>
                          <span>Settings &amp; Preferences</span>
                        </NavLink>
                        <button
                          type="button"
                          onClick={() => {
                            closeAllDropdowns();
                            userService.promptSelfPasswordReset(Swal);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-amber-300 hover:text-amber-100 hover:bg-amber-500/10 transition text-left cursor-pointer"
                        >
                          <i className="bi bi-key-fill text-amber-400 text-sm"></i>
                          <span>Reset / Change Password</span>
                        </button>
                        {!isStudent && (
                          <NavLink
                            to="/admin"
                            onClick={closeAllDropdowns}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition"
                          >
                            <i className="bi bi-shield-lock text-amber-400 text-sm"></i>
                            <span>Admin Control Panel</span>
                          </NavLink>
                        )}
                        {isAdmin && (
                          <NavLink
                            to="/admin/backups"
                            onClick={closeAllDropdowns}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition"
                          >
                            <i className="bi bi-database-fill-down text-emerald-400 text-sm"></i>
                            <span>Database Backups</span>
                          </NavLink>
                        )}
                      </div>

                      {/* Divider */}
                      <div className="my-1.5 border-t border-slate-800/80"></div>

                      {/* Logout Option */}
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:text-white hover:bg-rose-600/90 transition cursor-pointer group"
                      >
                        <span className="flex items-center gap-2.5">
                          <i className="bi bi-box-arrow-right text-sm group-hover:translate-x-0.5 transition-transform"></i>
                          <span>Sign Out</span>
                        </span>
                        <i className="bi bi-power text-[11px] opacity-70"></i>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* DIRECT LOGOUT ICON BUTTON (DESKTOP) */}
              <button
                type="button"
                onClick={handleLogout}
                className="hidden xl:flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-rose-300 bg-slate-900/80 hover:bg-rose-500/15 border border-slate-800 hover:border-rose-500/30 transition-all cursor-pointer"
                title="Sign Out / Logout"
                aria-label="Logout"
              >
                <i className="bi bi-box-arrow-right text-sm"></i>
              </button>

              {/* MOBILE ACTION BUTTONS & HAMBURGER TOGGLE */}
              <div className="flex items-center gap-1 lg:hidden">
                <button
                  type="button"
                  onClick={() => setSearchModalOpen(true)}
                  className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white focus:outline-none cursor-pointer"
                  aria-label="Search"
                >
                  <i className="bi bi-search text-sm"></i>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-semibold text-xs border border-sky-400/30 shadow-md shadow-sky-500/20 active:scale-95 transition cursor-pointer"
                  aria-label="Open Navigation Menu"
                >
                  <i className="bi bi-grid-fill text-xs"></i>
                  <span>Menu</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </header>

      {/* ========================================================================= */}
      {/* 4. COMMAND PALETTE / GLOBAL SEARCH SPOTLIGHT MODAL (Ctrl+K) */}
      {/* Portaled directly to body so it never gets clipped or contained */}
      {/* ========================================================================= */}
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {searchModalOpen && (
            <div className="fixed inset-0 z-[99999] flex items-start justify-center pt-16 px-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
                onClick={() => setSearchModalOpen(false)}
              />

              {/* Spotlight Modal Box */}
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="relative w-full max-w-xl bg-slate-900/98 backdrop-blur-2xl border border-slate-700/80 rounded-2xl shadow-2xl shadow-black p-4 z-10 ring-1 ring-sky-500/30"
              >
                {/* Search Bar Input */}
                <div className="relative flex items-center mb-3">
                  <i className="bi bi-search absolute left-3 text-sky-400 text-base"></i>
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setSelectedSearchIndex(0);
                    }}
                    placeholder="Search master pages, tools, roadmaps, tutorials..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-10 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500/70 shadow-inner"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 text-slate-400 hover:text-white"
                    >
                      <i className="bi bi-x-circle-fill"></i>
                    </button>
                  )}
                </div>

                {/* Quick Results List */}
                <div className="max-h-80 overflow-y-auto space-y-1 pr-1">
                  {searchResults.length === 0 ? (
                    <div className="py-10 text-center text-slate-500 text-sm">
                      <i className="bi bi-search text-2xl block mb-2 opacity-50"></i>
                      No navigation links found matching "{searchQuery}"
                    </div>
                  ) : (
                    searchResults.map((item, idx) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={() => {
                          setSearchModalOpen(false);
                          setSearchQuery("");
                        }}
                        className={`flex items-center justify-between p-2.5 rounded-xl border transition-all duration-150 ${
                          idx === selectedSearchIndex
                            ? "bg-sky-500/20 text-white border-sky-500/40 shadow-sm"
                            : "bg-slate-950/40 text-slate-300 hover:bg-slate-800/80 hover:text-white border-slate-800/60"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-slate-800/90 border border-slate-700/60 flex items-center justify-center text-sky-400 text-sm flex-shrink-0">
                            <i className={`bi ${item.icon}`}></i>
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold truncate text-white">{item.label}</p>
                            {item.desc && (
                              <p className="text-[10px] text-slate-400 line-clamp-1">{item.desc}</p>
                            )}
                          </div>
                        </div>

                        <span className="text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-slate-800 text-slate-400 border border-slate-700/60 flex-shrink-0 ml-2">
                          {item.group}
                        </span>
                      </NavLink>
                    ))
                  )}
                </div>

                {/* Footer instructions */}
                <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-2">
                    <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-[10px]">ESC</kbd> to close
                  </span>
                  <span>Press item to navigate immediately</span>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* ========================================================================= */}
      {/* 5. NEXT-LEVEL RICH MOBILE DRAWER NAVIGATION (SLIDE OVER FROM RIGHT) */}
      {/* Portaled directly to document.body so it is 100% visible on any mobile device */}
      {/* ========================================================================= */}
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {mobileMenuOpen && (
            <div className="fixed inset-0 z-[99999] lg:hidden flex justify-end">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
                onClick={() => setMobileMenuOpen(false)}
              />

              {/* Slide-out Menu Panel */}
              <motion.div
                ref={mobileMenuRef}
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 220 }}
                className="relative h-dvh w-full max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col overflow-hidden z-10"
              >
                {/* Drawer Top Header: User Profile Card */}
                <div className="p-4 border-b border-slate-800/80 bg-slate-950/90">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-sky-500/20 overflow-hidden">
                        {userAvatar ? (
                          <img
                            src={userAvatar}
                            alt="Avatar"
                            className="w-full h-full object-cover"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                        ) : (
                          userInitials
                        )}
                        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-950"></span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white truncate">{user?.name || "Admin"}</p>
                        <div className="flex items-center gap-1.5 text-[10px]">
                          <span className="text-sky-400 font-semibold uppercase tracking-wider">{user?.role || "Faculty"}</span>
                          <span className="text-slate-600">•</span>
                          <span className="text-emerald-400 font-medium flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                            Online
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setMobileMenuOpen(false)}
                      className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                      aria-label="Close navigation"
                    >
                      <i className="bi bi-x-lg text-lg"></i>
                    </button>
                  </div>

                  {/* Mobile Tab Switcher for Quick Filtering */}
                  <div className="flex items-center gap-1 mt-3 p-1 bg-slate-900 rounded-xl border border-slate-800/80 overflow-x-auto">
                    <button
                      type="button"
                      onClick={() => setMobileTab("all")}
                      className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                        mobileTab === "all"
                          ? "bg-sky-500 text-white shadow-sm"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      All Sections
                    </button>
                    {!isStudent && (
                      <button
                        type="button"
                        onClick={() => setMobileTab("master")}
                        className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                          mobileTab === "master"
                            ? "bg-sky-500 text-white shadow-sm"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        Master
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setMobileTab("tools")}
                      className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                        mobileTab === "tools"
                          ? "bg-cyan-500 text-white shadow-sm"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Tools
                    </button>
                    <button
                      type="button"
                      onClick={() => setMobileTab("tutorials")}
                      className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                        mobileTab === "tutorials"
                          ? "bg-purple-600 text-white shadow-sm"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Tutorials
                    </button>
                  </div>
                </div>

                {/* Mobile Search input */}
                <div className="p-3 border-b border-slate-800/80 bg-slate-950/60">
                  <div className="relative">
                    <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                    <input
                      type="text"
                      value={mobileSearchQuery}
                      onChange={(e) => setMobileSearchQuery(e.target.value)}
                      placeholder="Search any page, tool, roadmap..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500/60"
                    />
                    {mobileSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setMobileSearchQuery("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs"
                      >
                        <i className="bi bi-x-circle-fill"></i>
                      </button>
                    )}
                  </div>

                  {/* Instant Search Results Box on Mobile */}
                  {mobileFilteredSearchResults.length > 0 && (
                    <div className="mt-2 p-1.5 bg-slate-950 rounded-xl border border-slate-800 max-h-56 overflow-y-auto space-y-1">
                      <div className="px-2 py-1 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        Matching Results ({mobileFilteredSearchResults.length})
                      </div>
                      {mobileFilteredSearchResults.map((item) => (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between p-2 rounded-lg text-xs text-slate-300 hover:bg-slate-800 hover:text-white border border-transparent hover:border-slate-700"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <i className={`bi ${item.icon} text-sky-400 text-sm`}></i>
                            <div className="min-w-0">
                              <p className="font-semibold truncate text-white">{item.label}</p>
                              {item.desc && <p className="text-[10px] text-slate-400 truncate">{item.desc}</p>}
                            </div>
                          </div>
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700">
                            {item.group}
                          </span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>

                {/* Scrollable Navigation Body */}
                <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3">
                  
                  {/* 1. DASHBOARD TILE (Hidden for students) */}
                  {!isStudent && (mobileTab === "all") && (
                    <NavLink
                      to="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between p-3 rounded-2xl border transition-all duration-150 ${
                          isActive
                            ? "bg-sky-500/20 text-white border-sky-500/40 shadow-sm"
                            : "bg-slate-950/60 text-slate-300 hover:bg-slate-800 hover:text-white border-slate-800/80"
                        }`
                      }
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30 flex items-center justify-center text-base">
                          <i className="bi bi-speedometer2"></i>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">Dashboard Overview</p>
                          <p className="text-[10px] text-slate-400">Live stats, student batches & insights</p>
                        </div>
                      </div>
                      <i className="bi bi-chevron-right text-slate-500 text-xs"></i>
                    </NavLink>
                  )}


                  {/* 2. MASTER SECTION (CARDS & GROUPS) (Hidden for students) */}
                  {!isStudent && (mobileTab === "all" || mobileTab === "master") && (
                    <div className="border border-slate-800/80 rounded-2xl overflow-hidden bg-slate-950/40">
                      <button
                        type="button"
                        onClick={() => setMobileActiveAccordion(mobileActiveAccordion === "master" ? null : "master")}
                        className="w-full flex items-center justify-between p-3 text-xs font-bold text-slate-200 hover:bg-slate-800/60 transition cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded-lg bg-sky-500/20 text-sky-400 border border-sky-500/30 flex items-center justify-center">
                            <i className="bi bi-layers-half text-xs"></i>
                          </span>
                          <span>Master Management Portal</span>
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-semibold text-sky-400 bg-sky-500/15 px-2 py-0.5 rounded-full border border-sky-500/20">
                            {masterGroups.reduce((acc, g) => acc + g.items.length, 0)} Items
                          </span>
                          <i
                            className={`bi bi-chevron-down text-slate-400 transition-transform ${
                              mobileActiveAccordion === "master" || mobileTab === "master" ? "rotate-180 text-sky-400" : ""
                            }`}
                          ></i>
                        </div>
                      </button>

                      {(mobileActiveAccordion === "master" || mobileTab === "master") && (
                        <div className="border-t border-slate-800/80 bg-slate-950/90 p-2.5 space-y-3">
                          {masterGroups.map((group) => (
                            <div key={group.id} className="space-y-1.5">
                              <div className="flex items-center gap-1.5 px-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                <i className={`bi ${group.icon} text-sky-400`}></i>
                                <span>{group.title}</span>
                              </div>

                              <div className="space-y-1">
                                {group.items.map((item) => (
                                  <NavLink
                                    key={item.to}
                                    to={item.to}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({ isActive }) =>
                                      `flex items-start gap-2.5 p-2 rounded-xl text-xs transition ${
                                        isActive
                                          ? "bg-sky-500/20 text-sky-200 border border-sky-500/30 font-semibold"
                                          : "text-slate-300 hover:text-white hover:bg-slate-800/80"
                                      }`
                                    }
                                  >
                                    <div className="w-6 h-6 rounded-lg bg-slate-800 text-sky-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                                      <i className={`bi ${item.icon} text-xs`}></i>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <div className="flex items-center justify-between">
                                        <p className="font-semibold truncate text-white">{item.label}</p>
                                        {item.badge && (
                                          <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold border ${item.badgeColor || "bg-sky-500/20 text-sky-400 border-sky-500/30"}`}>
                                            {item.badge}
                                          </span>
                                        )}
                                      </div>
                                      <p className="text-[10px] text-slate-400 line-clamp-1">{item.desc}</p>
                                    </div>
                                  </NavLink>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* 3. TOOLS SECTION (CARDS & GROUPS) */}
                  {(mobileTab === "all" || mobileTab === "tools") && (
                    <div className="border border-slate-800/80 rounded-2xl overflow-hidden bg-slate-950/40">
                      <button
                        type="button"
                        onClick={() => setMobileActiveAccordion(mobileActiveAccordion === "tools" ? null : "tools")}
                        className="w-full flex items-center justify-between p-3 text-xs font-bold text-slate-200 hover:bg-slate-800/60 transition cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center">
                            <i className="bi bi-tools text-xs"></i>
                          </span>
                          <span>Tools</span>
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-semibold text-cyan-400 bg-cyan-500/15 px-2 py-0.5 rounded-full border border-cyan-500/20">
                            {toolsGroups.reduce((acc, g) => acc + g.items.length, 0)} Items
                          </span>
                          <i
                            className={`bi bi-chevron-down text-slate-400 transition-transform ${
                              mobileActiveAccordion === "tools" || mobileTab === "tools" ? "rotate-180 text-cyan-400" : ""
                            }`}
                          ></i>
                        </div>
                      </button>

                      {(mobileActiveAccordion === "tools" || mobileTab === "tools") && (
                        <div className="border-t border-slate-800/80 bg-slate-950/90 p-2.5 space-y-3">
                          {toolsGroups.map((group) => (
                            <div key={group.id} className="space-y-1.5">
                              <div className="flex items-center gap-1.5 px-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                <i className={`bi ${group.icon} text-cyan-400`}></i>
                                <span>{group.title}</span>
                              </div>

                              <div className="space-y-1">
                                {group.items.map((item) => (
                                  <NavLink
                                    key={item.to}
                                    to={item.to}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({ isActive }) =>
                                      `group flex items-start gap-2.5 p-2.5 rounded-xl transition border ${
                                        isActive
                                          ? "bg-cyan-500/20 text-cyan-200 border-cyan-500/30"
                                          : "bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white border-slate-800/60"
                                      }`
                                    }
                                  >
                                    <div className="w-8 h-8 rounded-lg bg-slate-800/90 border border-slate-700/60 flex items-center justify-center text-cyan-400 flex-shrink-0 mt-0.5">
                                      <i className={`bi ${item.icon} text-sm`}></i>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center justify-between">
                                        <p className="text-xs font-semibold truncate text-white">{item.label}</p>
                                        {item.tag && (
                                          <span className="text-[9px] px-1.5 py-0.2 rounded font-medium bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                                            {item.tag}
                                          </span>
                                        )}
                                      </div>
                                      <p className="text-[10px] text-slate-400 line-clamp-1">{item.desc}</p>
                                    </div>
                                  </NavLink>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* 4. TUTORIALS SECTION (CATEGORIZED WITH FILTER TABS) */}
                  {(mobileTab === "all" || mobileTab === "tutorials") && (
                    <div className="border border-slate-800/80 rounded-2xl overflow-hidden bg-slate-950/40">
                      <button
                        type="button"
                        onClick={() => setMobileActiveAccordion(mobileActiveAccordion === "tutorials" ? null : "tutorials")}
                        className="w-full flex items-center justify-between p-3 text-xs font-bold text-slate-200 hover:bg-slate-800/60 transition cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded-lg bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center">
                            <i className="bi bi-journal-bookmark-fill text-xs"></i>
                          </span>
                          <span>Tutorials</span>
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-semibold text-purple-400 bg-purple-500/15 px-2 py-0.5 rounded-full border border-purple-500/20">
                            {tutorialsItems.length} Tracks
                          </span>
                          <i
                            className={`bi bi-chevron-down text-slate-400 transition-transform ${
                              mobileActiveAccordion === "tutorials" || mobileTab === "tutorials" ? "rotate-180 text-purple-400" : ""
                            }`}
                          ></i>
                        </div>
                      </button>

                      {(mobileActiveAccordion === "tutorials" || mobileTab === "tutorials") && (
                        <div className="border-t border-slate-800/80 bg-slate-950/90 p-2.5 space-y-2.5">
                          {/* Mobile category pills */}
                          <div className="flex items-center gap-1 overflow-x-auto pb-1">
                            {tutorialsCategories.map((cat) => (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => setMobileTutorialCategory(cat.id)}
                                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition cursor-pointer ${
                                  mobileTutorialCategory === cat.id
                                    ? "bg-purple-600 text-white shadow-sm"
                                    : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                                }`}
                              >
                                <i className={`bi ${cat.icon} text-[10px]`}></i>
                                <span>{cat.label}</span>
                              </button>
                            ))}
                          </div>

                          {/* Mobile Roadmap Cards List */}
                          <div className="space-y-1.5 max-h-96 overflow-y-auto pr-0.5">
                            {mobileFilteredTutorials.map((item) => (
                              <NavLink
                                key={item.to}
                                to={item.to}
                                onClick={() => setMobileMenuOpen(false)}
                                className={({ isActive }) =>
                                  `flex items-center justify-between p-2.5 rounded-xl border transition ${
                                    isActive
                                      ? "bg-purple-500/20 text-purple-200 border-purple-500/30"
                                      : "bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white border-slate-800/60"
                                  }`
                                }
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm border ${item.color} flex-shrink-0`}>
                                    <i className={`bi ${item.icon}`}></i>
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-xs font-semibold truncate text-white">{item.label}</p>
                                    {item.desc && <p className="text-[10px] text-slate-400 line-clamp-1">{item.desc}</p>}
                                  </div>
                                </div>
                                {item.badge && (
                                  <span className="text-[9px] px-1.5 py-0.2 rounded font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 flex-shrink-0 ml-1">
                                    {item.badge}
                                  </span>
                                )}
                              </NavLink>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 5. USER SETTINGS & ACCOUNT SHORTCUTS */}
                  <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
                    <p className="px-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Account & System</p>
                    
                    <div className="grid grid-cols-2 gap-1.5">
                      <NavLink
                        to="/profile"
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-2 p-2.5 rounded-xl border transition text-xs font-medium ${
                            isActive
                              ? "bg-indigo-500/20 text-indigo-300 border-indigo-500/30 font-semibold"
                              : "bg-slate-950/60 text-slate-300 hover:bg-slate-800 hover:text-white border-slate-800/80"
                          }`
                        }
                      >
                        <i className="bi bi-person text-indigo-400 text-sm"></i>
                        <span>My Profile</span>
                      </NavLink>

                      <NavLink
                        to="/settings"
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-2 p-2.5 rounded-xl border transition text-xs font-medium ${
                            isActive
                              ? "bg-purple-500/20 text-purple-300 border-purple-500/30 font-semibold"
                              : "bg-slate-950/60 text-slate-300 hover:bg-slate-800 hover:text-white border-slate-800/80"
                          }`
                        }
                      >
                        <i className="bi bi-gear text-purple-400 text-sm"></i>
                        <span>Settings</span>
                      </NavLink>

                      <button
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          userService.promptSelfPasswordReset(Swal);
                        }}
                        className="col-span-2 flex items-center justify-center gap-2 p-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 text-xs font-semibold transition cursor-pointer"
                      >
                        <i className="bi bi-key-fill text-amber-400 text-sm"></i>
                        <span>Reset Account Password</span>
                      </button>

                      {impersonationStatus.isImpersonating && (
                        <button
                          type="button"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            handleExitImpersonation();
                          }}
                          className="col-span-2 flex items-center justify-center gap-2 p-2.5 rounded-xl border border-amber-400/50 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold text-xs shadow-md transition cursor-pointer"
                        >
                          <i className="bi bi-shield-shaded text-sm"></i>
                          <span>Return to Admin Account</span>
                        </button>
                      )}
                    </div>
                  </div>

                </div>

                {/* Drawer Bottom Actions: Sign Out */}
                <div className="p-4 border-t border-slate-800/80 bg-slate-950/90">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-600/30 transition cursor-pointer"
                  >
                    <i className="bi bi-box-arrow-right text-sm"></i>
                    <span>Sign Out of Account</span>
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default AuthNavBar;
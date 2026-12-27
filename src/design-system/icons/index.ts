import {
  Accessibility, Activity, AppWindow, Archive, Armchair, BedDouble, LampDesk, ArrowDown, ArrowLeft, ArrowLeftRight, ArrowRight,
  ArrowUp, ArrowUpRight, AtSign, Banknote, Bell, Blocks, Book, BookOpen,
  Bookmark, Braces, Briefcase, Bug, Building2, Calendar, Camera, Car,
  Cast, ChartArea, ChartColumn, ChartLine, ChartNoAxesCombined, ChartPie, Check, ChevronDown,
  ChevronLeft, ChevronRight, ChevronUp, ChevronsLeft, ChevronsRight, ChevronsUpDown, CircleAlert, CircleCheck,
  CircleQuestionMark, CircleUser, CircleX, Clapperboard, Clipboard, Clock, Cloud, Code,
  Coffee, Coins, Compass, Component, Contact, Copy, Cpu, CreditCard,
  Database, Download, Ellipsis, EllipsisVertical, Expand, ExternalLink, Eye, EyeOff,
  File, FileCheck, FileCode, FileImage, FileText, Files, Film, Folder,
  FolderOpen, FolderPlus, Funnel, Gauge, Gift, GitBranch, GitCommitHorizontal, GitMerge,
  GitPullRequest, Globe, Grid3x3, Hand, Hash, Headphones, Heart, HeartPulse,
  History, House, Image, Inbox, Info, Key, Landmark, Languages,
  Laptop, Layers, LayoutDashboard, LayoutGrid, Link, List, Loader, Lock,
  LockOpen, LogIn, LogOut, Mail, MapPin, Maximize, Megaphone, Menu,
  MessageCircle, MessageSquare, Mic, Minimize, Minus, Monitor, Moon, MousePointer2,
  Move, Music, Nfc, Notebook, Package, Palette, PanelLeft, PanelRight,
  Paperclip, Pause, Pencil, Percent, Phone, PhoneCall, PiggyBank, Pin,
  Plane, Play, Plus, Power, Presentation, Printer, Puzzle, Receipt,
  Redo2, RefreshCw, Repeat, Reply, Rocket, RotateCcw, Route, Rss,
  Ruler, Save, Scan, Scissors, Search, Send, Server, Settings,
  Share2, Shield, ShieldCheck, ShoppingBag, ShoppingBasket, ShoppingCart, Sigma, Signal,
  Signpost, SkipBack, SkipForward, SlidersHorizontal, Smartphone, Snowflake, Sparkles, Square,
  SquareStack, Star, Store, Sun, Table, Tablet, Tag, Target,
  Terminal, TramFront, Trash2, TrendingDown, TrendingUp, TriangleAlert, Truck, Type,
  Undo2, Upload, User, UserCheck, UserMinus, UserPlus, UserX, Users,
  Utensils, Video, Voicemail, Volume2, VolumeX, Wallet, Webhook, Wifi,
  Workflow, X, Zap, ZoomIn, ZoomOut,
} from 'lucide-react';

const groups = {
  interface: {
    Search, Settings, SlidersHorizontal, Menu, Ellipsis, EllipsisVertical, X, Check,
    Minus, Plus, Eye, EyeOff, Bell, Star, Heart, Bookmark,
    Calendar, Clock, Info, CircleQuestionMark, TriangleAlert, CircleAlert, CircleCheck, CircleX,
    Lock, LockOpen, Sun, Moon, Languages, Globe, Palette, Sparkles,
    Loader, Hash,
  },
  navigation: {
    House, LayoutGrid, LayoutDashboard, List, PanelLeft, PanelRight, Maximize, Minimize,
    ArrowUp, ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ArrowLeftRight, ChevronUp, ChevronDown,
    ChevronLeft, ChevronRight, ChevronsUpDown, ChevronsLeft, ChevronsRight, MapPin, Compass, ExternalLink,
    Signpost, Route, Move, Expand, AppWindow,
  },
  actions: {
    Copy, Pencil, Trash2, Save, Share2, Download, Upload, RefreshCw,
    RotateCcw, Undo2, Redo2, Scissors, LogIn, LogOut, Power, Zap,
    Link, Pin, Repeat, ZoomIn, ZoomOut, Hand, MousePointer2, Scan,
    History,
  },
  communication: {
    Mail, MessageCircle, MessageSquare, Phone, PhoneCall, Send, AtSign, Inbox,
    Megaphone, Rss, Voicemail, Reply, Headphones, Wifi, Signal,
  },
  files: {
    File, FileText, FileImage, FileCode, FileCheck, Folder, FolderOpen, FolderPlus,
    Archive, Paperclip, Book, BookOpen, Notebook, Files, Printer, Clipboard,
   
  },
  media: {
    Image, Camera, Play, Pause, Square, SkipForward, SkipBack, Volume2,
    VolumeX, Mic, Music, Film, Cast, Video, Clapperboard,
  },
  commerce: {
    ShoppingCart, ShoppingBag, ShoppingBasket, CreditCard, Wallet, Receipt, Tag, Package,
    Truck, Gift, Percent, Store, Landmark, Coins, PiggyBank, Banknote,
    Briefcase, Coffee, Utensils, Car, Plane, TramFront, HeartPulse, Snowflake,
    Nfc, Building2, Armchair, LampDesk, BedDouble,
  },
  users: {
    User, Users, UserPlus, UserMinus, UserCheck, UserX, CircleUser, Contact,
    Shield, ShieldCheck, Key, Accessibility,
  },
  development: {
    Terminal, Code, GitBranch, GitCommitHorizontal, GitMerge, GitPullRequest, Bug, Database,
    Server, Cloud, Cpu, Webhook, Braces, Component, Blocks, Layers,
    SquareStack, Puzzle, Workflow, Smartphone, Tablet, Laptop, Monitor, Grid3x3,
    Ruler, Type, Rocket,
  },
  analytics: {
    ChartLine, ChartColumn, ChartPie, ChartArea, ChartNoAxesCombined, TrendingUp, TrendingDown, Activity,
    Gauge, Target, Table, Funnel, Sigma, Presentation,
  },
} as const;

export type IconCategory = keyof typeof groups;
type KeysOf<T> = T extends unknown ? keyof T : never;
export type IconName = KeysOf<(typeof groups)[IconCategory]>;
export type IconComponent = typeof Search;

export const iconCategories = Object.keys(groups) as IconCategory[];

/** Every icon in the system, with the category it is documented under. */
export const icons = iconCategories.flatMap((category) =>
  Object.keys(groups[category]).map((name) => ({ name: name as IconName, category })),
);

export const iconComponents = Object.assign({}, ...Object.values(groups)) as Record<IconName, IconComponent>;

/** Search keywords that are not part of the icon name. */
export const iconKeywords: Partial<Record<IconName, string>> = {
  Trash2: 'delete remove bin', X: 'close dismiss', Ellipsis: 'more options', EllipsisVertical: 'more options kebab', House: 'home start',
  Pencil: 'edit write', CircleQuestionMark: 'help support', TriangleAlert: 'warning caution', CircleAlert: 'error danger', CircleCheck: 'success done',
  Bell: 'notification alert', Settings: 'gear preferences', SlidersHorizontal: 'filter adjust', Funnel: 'filter', Landmark: 'bank',
  LogOut: 'sign out exit', LogIn: 'sign in enter', Nfc: 'contactless tap', TramFront: 'train transport', Utensils: 'food restaurant',
  ArrowLeftRight: 'transfer swap', RefreshCw: 'reload sync', Snowflake: 'freeze', HeartPulse: 'health', PiggyBank: 'savings',
};

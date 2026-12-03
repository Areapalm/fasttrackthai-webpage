import {
  Bone,
  Accessibility,
  ArrowRight,
  Baby,
  Briefcase,
  Calendar,
  Car,
  Check,
  ChevronDown,
  Clock,
  Compass,
  FileText,
  Handshake,
  Heart,
  IdCard,
  Luggage,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Plane,
  Radar,
  Rocket,
  Route,
  Send,
  ShieldCheck,
  Star,
  Ticket,
  Timer,
  Users,
  X,
  Zap,
  Lock,
  Image as ImageLucide,
  Landmark,
  Bitcoin,
  QrCode,
  Crown,
  Headset,
  Award,
  Key,
  PlaneTakeoff,
  Target,
  User,
  Smile,
  Scale,
  CircleAlert,
  Globe,
  AlarmClock,
  ClipboardList,
  type LucideIcon,
  Anchor,
  ArrowLeftRight,
  BadgeCheck,
  Ban,
  Bath,
  BedDouble,
  Bell,
  Bike,
  Binoculars,
  Brain,
  Building2,
  Bus,
  Cake,
  CalendarDays,
  Camera,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Church,
  CircleCheck,
  CircleX,
  Clapperboard,
  CloudSun,
  CreditCard,
  Dog,
  DollarSign,
  Download,
  Droplets,
  Dumbbell,
  ExternalLink,
  Eye,
  Fan,
  FileCheck,
  Fish,
  Flame,
  Flower2,
  Footprints,
  Fuel,
  Gamepad2,
  Gauge,
  Gem,
  Gift,
  GraduationCap,
  Headphones,
  Hospital,
  Hotel,
  Hourglass,
  House,
  Languages,
  Laptop,
  Leaf,
  Lightbulb,
  Link,
  Map,
  MapPinned,
  Martini,
  Medal,
  Mic,
  Minus,
  Monitor,
  Mountain,
  Music,
  Package,
  Palette,
  ParkingCircle,
  PartyPopper,
  PawPrint,
  Pencil,
  Plus,
  Printer,
  Receipt,
  RefreshCw,
  Ruler,
  Sailboat,
  Scissors,
  ScrollText,
  Search,
  Settings,
  Share2,
  Ship,
  Shirt,
  ShowerHead,
  Shuffle,
  Siren,
  SlidersHorizontal,
  Smartphone,
  Snowflake,
  Sofa,
  Sparkles,
  Stamp,
  Stethoscope,
  Sun,
  Sunrise,
  Tent,
  ThumbsUp,
  TreePalm,
  TrendingUp,
  TriangleAlert,
  Trophy,
  Truck,
  Tv,
  Umbrella,
  UserCheck,
  Utensils,
  Video,
  Volume2,
  Wallet,
  Waves,
  Wifi,
  Wind,
  Wrench,
} from 'lucide-react'

interface IconProps {
  className?: string
}

const BRAND_CLASS = 'fill-current'

function Brand({ className = 'h-5 w-5', children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className={`${BRAND_CLASS} ${className}`} aria-hidden="true">
      {children}
    </svg>
  )
}

const brandIcons = {
  google: (p: IconProps) => (
    <svg viewBox="0 0 24 24" className={p.className ?? 'h-5 w-5'} aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.900c2.300-2.100 3.500-5.200 3.500-8.900z" />
      <path fill="#34A853" d="M12 24c3.200 0 6-1.100 7.900-2.900l-3.900-3c-1.100.7-2.500 1.200-4 1.200-3.100 0-5.700-2.100-6.600-4.900H1.400v3.100A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.400 14.400a7.200 7.200 0 0 1 0-4.800V6.500H1.400a12 12 0 0 0 0 10.900l4-3z" />
      <path fill="#EA4335" d="M12 4.800c1.800 0 3.300.6 4.600 1.800l3.400-3.400A12 12 0 0 0 1.400 6.500l4 3.100C6.300 6.900 8.900 4.800 12 4.800z" />
    </svg>
  ),
  instagram: (p: IconProps) => (
    <Brand {...p}>
      <path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z" />
    </Brand>
  ),
  telegram: (p: IconProps) => (
    <Brand {...p}>
      <path d="M9.8 15.3l-.4 4.1c.6 0 .9-.3 1.2-.6l2.9-2.7 6 4.4c1.1.6 1.9.3 2.1-1L23.9 4.2c.3-1.6-.6-2.2-1.6-1.8L1.2 10.5c-1.5.6-1.5 1.4-.3 1.8l5.4 1.7L18.9 6c.6-.4 1.1-.2.7.2L9.8 15.3z" />
    </Brand>
  ),
  whatsapp: (p: IconProps) => (
    <Brand {...p}>
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.700.9 3.700 1.4 5.7 1.4 6.600 0 12-5.4 12-12S18.6 0 12 0z" />
    </Brand>
  ),
  facebook: (p: IconProps) => (
    <Brand {...p}>
      <path d="M24 12a12 12 0 1 0-13.9 11.900v-8.400H7.100V12h3V9.4c0-3 1.800-4.700 4.500-4.700 1.300 0 2.700.2 2.700.2v3h-1.500c-1.500 0-2 .9-2 1.900V12h3.400l-.5 3.500h-2.800v8.400A12 12 0 0 0 24 12z" />
    </Brand>
  ),
  youtube: (p: IconProps) => (
    <Brand {...p}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.500 3.600 12 3.600 12 3.600s-7.500 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.100 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.900.5 9.4.5 9.4.5s7.500 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.900.5-5.8.5-5.8s0-3.9-.5-5.8zM9.600 15.600V8.400l6.2 3.600-6.2 3.600z" />
    </Brand>
  ),
  tiktok: (p: IconProps) => (
    <Brand {...p}>
      <path d="M12.500 0h3.300c.2 1.800 1.300 3.700 3.200 4.700.9.500 1.800.7 2.700.8v3.400c-1.700 0-3.300-.5-4.700-1.4v6.2c0 3.800-3.100 6.900-6.900 6.900S3.200 17.500 3.200 13.700s3.100-6.900 6.900-6.900c.3 0 .6 0 .9.100v3.500a3.400 3.400 0 1 0 2.500 3.300V0z" />
    </Brand>
  ),
}

const lucideIcons = {
  accessibility: Accessibility, arrowRight: ArrowRight, baby: Baby, briefcase: Briefcase,
  calendar: Calendar, car: Car, check: Check, chevronDown: ChevronDown, clock: Clock,
  compass: Compass, fileText: FileText, handshake: Handshake, heart: Heart, idCard: IdCard,
  luggage: Luggage, mail: Mail, mapPin: MapPin, menu: Menu, message: MessageCircle, moon: Moon,
  phone: Phone, plane: Plane, radar: Radar, rocket: Rocket, route: Route, send: Send,
  shield: ShieldCheck, star: Star, ticket: Ticket, timer: Timer, users: Users, close: X,
  zap: Zap, lock: Lock, image: ImageLucide, bank: Landmark, crown: Crown, key: Key, takeoff: PlaneTakeoff, target: Target, user: User, smile: Smile, scale: Scale, alert: CircleAlert, globe: Globe, alarm: AlarmClock, clipboard: ClipboardList, headset: Headset, award: Award, crypto: Bitcoin, qr: QrCode,
  lightbulb: Lightbulb, warning: TriangleAlert, bed: BedDouble, smartphone: Smartphone, waves: Waves, ruler: Ruler, languages: Languages, shower: ShowerHead, wifi: Wifi, flame: Flame, passport: Stamp, sparkles: Sparkles, home: House, bus: Bus, party: PartyPopper, siren: Siren, shieldCheck: ShieldCheck, utensils: Utensils, leaf: Leaf, clapper: Clapperboard, building: Building2, chef: ChefHat, headphones: Headphones, compass2: Compass, packageIcon: Package, gem: Gem, anchor: Anchor, sailboat: Sailboat, palm: TreePalm, scroll: ScrollText, sun: Sun, sliders: SlidersHorizontal, thumbsUp: ThumbsUp, settings: Settings, sunrise: Sunrise, brain: Brain, exchange: ArrowLeftRight, fish: Fish, trend: TrendingUp, cocktail: Martini, refresh: RefreshCw, bike: Bike, graduation: GraduationCap, hourglass: Hourglass, map: Map, dollar: DollarSign, music: Music, video: Video, mic: Mic, wrench: Wrench, search: Search, printer: Printer, scissors: Scissors, palette: Palette, dumbbell: Dumbbell, flower: Flower2, bell: Bell, truck: Truck, shirt: Shirt, hospital: Hospital, laptop: Laptop, creditCard: CreditCard, camera: Camera, wallet: Wallet, ship: Ship, footprints: Footprints, mountain: Mountain, cloudSun: CloudSun, ban: Ban, link: Link, eye: Eye, gift: Gift, cake: Cake, medal: Medal, trophy: Trophy, stethoscope: Stethoscope, droplets: Droplets, snowflake: Snowflake, wind: Wind, monitor: Monitor, churchIcon: Church, paw: PawPrint, shuffle: Shuffle, pencil: Pencil, fileCheck: FileCheck, gamepad: Gamepad2, volume: Volume2, chevronRight: ChevronRight, chevronLeft: ChevronLeft, bath: Bath, fuel: Fuel, gauge: Gauge, parking: ParkingCircle, tent: Tent, binoculars: Binoculars, umbrella: Umbrella, hotel: Hotel, share: Share2, mapPinned: MapPinned, calendarDays: CalendarDays, userCheck: UserCheck, badgeCheck: BadgeCheck, receipt: Receipt, checkCircle: CircleCheck, xCircle: CircleX, plus: Plus, minus: Minus, download: Download, externalLink: ExternalLink, fan: Fan, sofa: Sofa, tv: Tv, dog: Dog, baby2: Baby, pin: MapPin, bone: Bone, church: Church, landmark: Landmark,
} satisfies Record<string, LucideIcon>

export type IconName = keyof typeof brandIcons | keyof typeof lucideIcons

export function Icon({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  if (name in brandIcons) {
    const B = brandIcons[name as keyof typeof brandIcons]
    return <B className={className} />
  }
  const L = lucideIcons[name as keyof typeof lucideIcons] ?? Sparkles
  return <L className={className} aria-hidden="true" strokeWidth={1.8} />
}

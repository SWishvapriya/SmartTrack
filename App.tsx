import React, { useState, useEffect } from 'react';
import { 
  BusFront, 
  MapPin, 
  Calendar, 
  Ticket, 
  Bell, 
  User, 
  ChevronLeft, 
  Menu, 
  ArrowUpDown,
  CreditCard,
  CheckCircle,
  QrCode,
  LogOut,
  Settings,
  History,
  Info,
  Clock,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  ChevronRight,
  ChevronDown,
  Home,
  Wifi,
  Signal,
  Battery,
  Languages,
  Plus,
  Map as MapIcon,
  MessageSquare,
  Scan,
  Volume2,
  Eye,
  EyeOff,
  Info as InfoCircle,
  Navigation,
  CheckSquare,
  Square,
  Download,
  AlertTriangle,
  Moon,
  Share2,
  Inbox
} from 'lucide-react';
import { MOCK_BUSES, MOCK_NOTIFICATIONS } from './constants';
import { Bus, BusType, Notification } from './types';

// Define the View type
type View = 
  | 'splash'
  | 'onboarding1'
  | 'onboarding2'
  | 'onboarding3'
  | 'welcome' 
  | 'login' 
  | 'signup' 
  | 'forgot' 
  | 'dashboard' 
  | 'find_buses' 
  | 'ticket_prices' 
  | 'reserve_seats' 
  | 'find_live' 
  | 'timetable' 
  | 'booking_list' 
  | 'tracking_list' 
  | 'price_list' 
  | 'seat_selection' 
  | 'payment' 
  | 'otp_verify' 
  | 'confirmation' 
  | 'eticket' 
  | 'live_map' 
  | 'notifications' 
  | 'my_bookings' 
  | 'profile';

/**
 * Front Bus Icon - Silhouette design matching the user's provided image
 */
const FrontBusIcon = ({ className = "w-14 h-14", color = "currentColor" }: { className?: string, color?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    {/* Mirror stalks */}
    <path d="M4 7.5 L2.5 6.5 M20 7.5 L21.5 6.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
    {/* Mirrors */}
    <rect x="0.8" y="6.5" width="2" height="5" rx="0.8" fill={color} />
    <rect x="21.2" y="6.5" width="2" height="5" rx="0.8" fill={color} />
    
    {/* Main Body */}
    <rect x="3.5" y="3" width="17" height="17" rx="3.5" fill={color} />
    
    {/* Details (White fill on color body) */}
    {/* Destination display bar */}
    <rect x="7" y="5" width="10" height="1.5" rx="0.3" fill="white" />
    {/* Main Windshield */}
    <path d="M5.5 8 C5.5 7.5 6 7 6.5 7 H17.5 C18 7 18.5 7.5 18.5 8 V11.5 C18.5 12.5 18 13.5 17 13.5 H7 C6 13.5 5.5 12.5 5.5 11.5 V8 Z" fill="white" />
    {/* Front Grille/Logo area */}
    <path d="M10 16 H14 L13.5 18.5 H10.5 L10 16 Z" fill="white" />
    {/* Circular Headlights */}
    <circle cx="7" cy="17" r="2" fill="white" />
    <circle cx="17" cy="17" r="2" fill="white" />
    
    {/* Bottom Wheels/Legs */}
    <rect x="6" y="20" width="2.5" height="2.5" rx="0.5" fill={color} />
    <rect x="15.5" y="20" width="2.5" height="2.5" rx="0.5" fill={color} />
  </svg>
);

// Payment Method Icons - Standardized Size w-12 h-8
const VisaIcon = () => (
  <svg viewBox="0 0 48 32" className="w-12 h-8">
    <rect width="48" height="32" rx="4" fill="#1A1F71" />
    <text x="24" y="21" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle" fontWeight="black">VISA</text>
    <rect x="4" y="24" width="40" height="2" fill="#F79E1B" opacity="0.8" />
  </svg>
);

const MastercardIcon = () => (
  <svg viewBox="0 0 48 32" className="w-12 h-8">
    <rect width="48" height="32" rx="4" fill="#222" />
    <circle cx="18" cy="16" r="8" fill="#EB001B" />
    <circle cx="30" cy="16" r="8" fill="#F79E1B" opacity="0.8" />
  </svg>
);

const EzCashIcon = () => (
  <div className="w-12 h-8 bg-[#ED1C24] rounded flex items-center justify-center border border-black/5 shadow-sm">
    <span className="text-white text-[8px] font-black leading-none italic">eZ cash</span>
  </div>
);

const McashIcon = () => (
  <div className="w-12 h-8 bg-[#00A651] rounded flex items-center justify-center border border-black/5 shadow-sm">
    <span className="text-white text-[8px] font-black leading-none">mCash</span>
  </div>
);

const LankaQrIcon = () => (
  <div className="w-12 h-8 bg-white border border-gray-200 rounded flex flex-col items-center justify-center p-0.5 shadow-sm">
    <QrCode className="w-3.5 h-3.5 text-red-600" />
    <span className="text-[5px] font-black text-gray-800 leading-none mt-0.5 uppercase">LankaQR</span>
  </div>
);

// Custom Steering Wheel Icon
const SteeringWheelIcon = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <circle cx="12" cy="12" r="10" fill="none" stroke="black" strokeWidth="2" />
    <circle cx="12" cy="12" r="2.5" />
    <path d="M12 12L12 2" stroke="black" strokeWidth="2" />
    <path d="M12 12L4 18" stroke="black" strokeWidth="2" />
    <path d="M12 12L20 18" stroke="black" strokeWidth="2" />
    <circle cx="12" cy="12" r="1.5" fill="white" />
  </svg>
);

// Custom Bus Icon (Side View)
const ModernBusIcon = ({ className = "w-14 h-14" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M8 6h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a3 3 0 0 1 3-3h3z" />
    <path d="M2 14h20" />
    <path d="M6 18h.01" strokeWidth="3" />
    <path d="M18 18h.01" strokeWidth="3" />
    <path d="M22 10v4" />
    <path d="M5 6V4a1 1 0 0 1 1-1h2" />
    <path d="M14 6V3" />
  </svg>
);

const Footer = () => (
  <div className="mt-auto mb-16 text-center w-full px-6 flex flex-col items-center py-6 shrink-0">
    <p className="font-serif font-bold text-xl text-[#003d7c]">Smart Track</p>
    <p className="text-xs font-bold text-black/50 uppercase tracking-[0.2em] leading-relaxed">Intelligent transport Solutions</p>
  </div>
);

const Header = ({ title, showHome = true, backView = 'dashboard', onNavigate }: { title: string; showHome?: boolean, backView?: View, onNavigate: (view: View) => void }) => (
  <header className="bg-[#003d7c] text-white pt-10 pb-4 px-5 flex flex-col shadow-lg shrink-0">
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center space-x-4">
        <button onClick={() => onNavigate(backView as View)} className="p-1"><ChevronLeft className="w-6 h-6" /></button>
        {showHome && <button onClick={() => onNavigate('dashboard')} className="p-1"><Home className="w-6 h-6" /></button>}
      </div>
      <div className="flex items-center space-x-4">
        <button onClick={() => onNavigate('my_bookings')} className="bg-white text-[#003d7c] w-6 h-6 flex items-center justify-center rounded-sm text-[10px] font-bold">B.</button>
        <button onClick={() => onNavigate('notifications')}><Bell className="w-6 h-6" /></button>
        <button onClick={() => onNavigate('profile')}><User className="w-6 h-6" /></button>
      </div>
    </div>
    <h1 className="text-2xl font-serif font-bold text-center">{title}</h1>
  </header>
);

const InputField = ({ placeholder, icon: Icon, type = "text", rightIcon: RightIcon, className = "", value, onChange, onClick, readOnly, hideRightIcon = false, minimal = false }: any) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = type === 'password';
  const inputType = isPasswordField ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={`relative mb-4 w-full px-4 ${className}`}>
      <div className="relative">
        <input 
          type={inputType} 
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onClick={onClick}
          readOnly={readOnly}
          className={`w-full py-4 rounded-full border-none bg-white shadow-[0_8px_15px_rgba(0,0,0,0.12)] text-[#333] text-[18px] font-serif font-bold focus:outline-none placeholder:text-[#888] transition-all ${minimal ? 'px-6' : 'px-14'}`}
        />
        {(Icon && !minimal) && <Icon className="absolute left-6 top-1/2 -translate-y-1/2 text-[#888] w-6 h-6" />}
        
        {!hideRightIcon && (
          isPasswordField ? (
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          ) : (
            RightIcon && (
              <div className="absolute right-6 top-1/2 -translate-y-1/2 text-[#888] pointer-events-none">
                <RightIcon className="w-6 h-6 fill-[#888]" />
              </div>
            )
          )
        )}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('splash');
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [selectedSeat, setSelectedSeat] = useState<string>('');
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const [selectedBusType, setSelectedBusType] = useState<BusType>(BusType.ALL);
  const [selectedDate, setSelectedDate] = useState('');
  const [isBusTypeModalOpen, setIsBusTypeModalOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const [paymentTime, setPaymentTime] = useState<string>('');
  const [isPaymentComplete, setIsPaymentComplete] = useState(false);
  const [showAllNotifications, setShowAllNotifications] = useState(false);
  
  // Real-world clock state
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    const dateStr = date.toLocaleDateString('en-GB', options);
    const dayName = date.toLocaleDateString('en-GB', { weekday: 'long' });
    return { dateStr, dayName };
  };

  useEffect(() => {
    if (currentView === 'splash') {
      const timer = setInterval(() => {
        setLoadingProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            setTimeout(() => setCurrentView('onboarding1'), 300);
            return 100;
          }
          return prev + 4;
        });
      }, 40);
      return () => clearInterval(timer);
    }
  }, [currentView]);

  const swapLocations = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
  };

  const handleDownload = () => {
    const newNotif: Notification = {
      id: Date.now().toString(),
      type: 'notification',
      title: 'Download complete',
      message: 'Your E-Ticket has been downloaded successfully to your device.',
      time: formatTime(new Date()),
      date: new Date().toISOString().split('T')[0].replace(/-/g, '.')
    };
    setNotifications([newNotif, ...notifications]);
    alert("Download complete! Your E-Ticket is saved.");
  };

  const onHandlePayment = () => {
    // Capture real-world payment time automatically
    setPaymentTime(formatTime(new Date()));
    setIsPaymentComplete(true);
    setCurrentView('otp_verify');
  };

  const StatusBar = ({ light = false }) => (
    <div className={`absolute top-0 left-0 right-0 z-[100] px-6 pt-2 pb-1 flex justify-between items-center ${light ? 'text-white' : 'text-gray-800'} pointer-events-none`}>
      <div className="text-[14px] font-bold">{formatTime(currentTime).split(' ')[0]}</div>
      <div className="flex items-center space-x-1.5">
        <Volume2 className="w-4 h-4" />
        <Wifi className="w-4 h-4" />
        <Signal className="w-4 h-4" />
        <div className={`border ${light ? 'border-white' : 'border-gray-800'} rounded-[1px] px-[0.5px] flex items-center`}>
          <div className={`w-3 h-1.5 ${light ? 'bg-white' : 'bg-gray-800'}`}></div>
        </div>
      </div>
    </div>
  );

  const BusTypeSelectionModal = () => (
    <div className="absolute inset-0 z-[200] bg-black/40 flex items-end justify-center">
      <div className="bg-white w-full rounded-t-[30px] p-8 pb-12 shadow-2xl animate-in slide-in-from-bottom duration-300">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-serif font-bold text-[#003d7c]">Select Bus Type</h3>
          <button onClick={() => setIsBusTypeModalOpen(false)} className="text-gray-400 font-bold p-1">Close</button>
        </div>
        <div className="space-y-4">
          {[BusType.ALL, BusType.SEMI_LUXURY, BusType.LUXURY, BusType.SUPER_LUXURY].map((type) => (
            <button 
              key={type}
              onClick={() => { setSelectedBusType(type as BusType); setIsBusTypeModalOpen(false); }}
              className={`w-full py-4 px-6 rounded-full border text-left font-bold flex justify-between items-center ${selectedBusType === type ? 'border-[#003d7c] bg-[#003d7c]/5 text-[#003d7c]' : 'border-gray-100 text-gray-700'}`}
            >
              {type === BusType.ALL ? 'All Bus Types' : type}
              {selectedBusType === type && <CheckCircle className="w-5 h-5" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderView = () => {
    switch (currentView) {
      case 'splash':
        return (
          <div className="relative h-full w-full bg-[#003d7c] flex flex-col items-center justify-between">
            <StatusBar light />
            <div className="flex-1 flex flex-col items-center justify-center">
               <div className="bg-white p-10 rounded-[4rem] border-[6px] border-black shadow-2xl mb-10 animate-pulse transition-all">
                 <FrontBusIcon className="w-28 h-28 text-black" color="#000000" />
               </div>
               <h1 className="text-[48px] font-serif font-bold text-white tracking-tight">SmartTrack</h1>
               <p className="text-white/60 text-xs uppercase tracking-[0.3em] font-bold mt-2">Intelligent transport solution</p>
            </div>
            <div className="mb-32 w-full px-12">
              <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden border border-white/20 p-[1px]">
                <div className="bg-white h-full rounded-full transition-all duration-300" style={{ width: `${loadingProgress}%` }}></div>
              </div>
            </div>
          </div>
        );

      case 'onboarding1':
        return (
          <div className="h-full bg-white flex flex-col items-center justify-center px-10">
            <StatusBar />
            <div className="w-64 h-64 bg-blue-50 rounded-full flex items-center justify-center mb-12 shadow-inner">
               <MapPin className="w-24 h-24 text-[#003d7c]" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-[#003d7c] mb-4 text-center">Real-Time Tracking</h2>
            <p className="text-gray-500 text-center font-medium leading-relaxed mb-16">
              Track your bus in real-time and never miss a ride again with our advanced GPS system.
            </p>
            <div className="flex space-x-2 mb-12">
              <div className="w-8 h-2 bg-[#003d7c] rounded-full"></div>
              <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
              <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
            </div>
            <button onClick={() => setCurrentView('onboarding2')} className="w-full py-4 bg-[#003d7c] text-white rounded-full font-bold text-lg shadow-lg flex items-center justify-center group">
              Next <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        );

      case 'onboarding2':
        return (
          <div className="h-full bg-white flex flex-col items-center justify-center px-10">
            <StatusBar />
            <div className="w-64 h-64 bg-blue-50 rounded-full flex items-center justify-center mb-12 shadow-inner">
               <Ticket className="w-24 h-24 text-[#003d7c]" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-[#003d7c] mb-4 text-center">Easy E-Ticketing</h2>
            <p className="text-gray-500 text-center font-medium leading-relaxed mb-16">
              Book your seats and purchase digital tickets instantly from anywhere at any time.
            </p>
            <div className="flex space-x-2 mb-12">
              <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
              <div className="w-8 h-2 bg-[#003d7c] rounded-full"></div>
              <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
            </div>
            <button onClick={() => setCurrentView('onboarding3')} className="w-full py-4 bg-[#003d7c] text-white rounded-full font-bold text-lg shadow-lg flex items-center justify-center group">
              Next <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        );

      case 'onboarding3':
        return (
          <div className="h-full bg-white flex flex-col items-center justify-center px-10">
            <StatusBar />
            <div className="w-64 h-64 bg-blue-50 rounded-full flex items-center justify-center mb-12 shadow-inner">
               <ShieldCheck className="w-24 h-24 text-[#003d7c]" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-[#003d7c] mb-4 text-center">Secure Payments</h2>
            <p className="text-gray-500 text-center font-medium leading-relaxed mb-16">
              Experience safe and secure transactions with our encrypted multi-payment gateway.
            </p>
            <div className="flex space-x-2 mb-12">
              <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
              <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
              <div className="w-8 h-2 bg-[#003d7c] rounded-full"></div>
            </div>
            <button onClick={() => setCurrentView('welcome')} className="w-full py-4 bg-[#003d7c] text-white rounded-full font-bold text-lg shadow-lg">
              Get Started
            </button>
          </div>
        );

      case 'welcome':
        return (
          <div className="h-full bg-white flex flex-col">
            <StatusBar light />
            <div className="bg-[#003d7c] h-[45%] rounded-b-[40px] flex flex-col items-center pt-20 shadow-2xl shrink-0">
              <h2 className="text-white text-4xl font-serif font-bold mb-10">Welcome to</h2>
              <div className="bg-white p-6 rounded-[3rem] shadow-2xl w-52 h-52 flex flex-col items-center justify-center border-b-4 border-gray-100">
                <div className="relative">
                  <FrontBusIcon className="w-20 h-20 text-[#003d7c]" color="#000000" />
                </div>
                <p className="text-[#003d7c] font-black text-xl mt-2">SmartTrack</p>
                <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest text-center mt-1">Intelligent transport solution</p>
              </div>
            </div>
            <div className="flex-1 flex flex-col items-center pt-12 overflow-y-auto px-4">
              <p className="text-center font-serif text-xl font-bold mb-14 px-10">Smart Bus Tracking &<br />E-Ticketing Platform.</p>
              <button onClick={() => setCurrentView('login')} className="w-full max-w-[300px] py-4 bg-[#003d7c] text-white rounded-full font-bold text-xl shadow-xl mb-6">Sign In</button>
              <button onClick={() => setCurrentView('signup')} className="w-full max-w-[300px] py-4 bg-[#003d7c] text-white rounded-full font-bold text-xl shadow-xl">Create Account</button>
              <div className="h-10 shrink-0"></div>
            </div>
          </div>
        );

      case 'login':
        return (
          <div className="h-full bg-white flex flex-col overflow-hidden">
            <StatusBar light />
            <div className="bg-[#003d7c] h-[30%] pt-14 px-6 flex flex-col items-start shrink-0">
              <button onClick={() => setCurrentView('welcome')} className="p-1"><ChevronLeft className="text-white w-8 h-8" /></button>
              <div className="w-full flex justify-center mt-2">
                <div className="bg-white p-4 rounded-3xl shadow-xl w-40 h-40 flex flex-col items-center justify-center">
                  <FrontBusIcon className="w-16 h-16 text-[#003d7c]" color="#000000" />
                  <p className="text-[#003d7c] font-black text-xs uppercase mt-1">SmartTrack</p>
                </div>
              </div>
            </div>
            <div className="flex-1 pt-24 flex flex-col items-center overflow-y-auto">
              <InputField placeholder="Username" icon={User} />
              <InputField placeholder="Password" type="password" icon={Smartphone} />
              <button onClick={() => setCurrentView('dashboard')} className="w-[80%] py-4 bg-[#003d7c] text-white rounded-full font-bold text-xl shadow-xl mt-6">Log In</button>
              <button onClick={() => setCurrentView('forgot')} className="mt-6 text-[#003d7c] font-bold">Forgot Your Password?</button>
              <p className="mt-10 text-gray-400 font-bold">Sign in with</p>
              <button className="w-[80%] py-4 bg-white border border-gray-200 rounded-full flex items-center justify-center space-x-4 mt-4 shadow-sm">
                <img src="https://www.google.com/favicon.ico" className="w-6 h-6" alt="google" />
                <span className="text-[#003d7c] font-bold">Google</span>
              </button>
              <div className="h-10 shrink-0"></div>
            </div>
          </div>
        );

      case 'signup':
        return (
          <div className="h-full bg-white flex flex-col overflow-hidden">
            <StatusBar light />
            <div className="bg-[#003d7c] h-[35%] pt-14 px-6 flex flex-col shrink-0">
              <div className="flex justify-between w-full">
                <button onClick={() => setCurrentView('login')} className="p-2"><ChevronLeft className="text-white w-7 h-7" /></button>
                <button className="p-2"><InfoCircle className="text-white w-7 h-7" /></button>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center pt-2">
                <div className="w-32 h-32 bg-transparent border-4 border-white rounded-full flex items-center justify-center">
                  <User className="w-20 h-20 text-white stroke-[1.5]" />
                </div>
                <div className="flex items-center justify-center w-full mt-8 space-x-3">
                  <div className="h-px bg-white flex-1 max-w-[80px]"></div>
                  <h2 className="text-white font-serif font-bold text-xl whitespace-nowrap">Create Account</h2>
                  <div className="h-px bg-white flex-1 max-w-[80px]"></div>
                </div>
              </div>
            </div>
            <div className="flex-1 pt-8 flex flex-col items-center overflow-y-auto">
              <InputField placeholder="Name" />
              <InputField placeholder="Email Address" />
              <InputField placeholder="Mobile Number" />
              <InputField placeholder="Password" type="password" />
              
              <div className="w-full px-10 mb-6">
                <p className="text-[14px] text-black font-black font-serif">Password must be at least 6 characters.</p>
              </div>

              <div className="w-full px-10 flex items-start space-x-3 mb-8">
                <input type="checkbox" className="w-5 h-5 mt-0.5 rounded border-gray-300 focus:ring-0" />
                <p className="text-[13px] font-bold leading-tight font-serif">
                  I Agree to the Terms of Service and <br /> Privacy Policy.
                </p>
              </div>

              <button 
                onClick={() => setCurrentView('login')} 
                className="w-[85%] py-4 bg-[#003d7c] text-white rounded-full font-serif font-bold text-2xl shadow-[0_10px_20px_rgba(0,0,0,0.2)] mb-8"
              >
                Sign Up
              </button>
            </div>
          </div>
        );

      case 'forgot':
        return (
          <div className="h-full bg-white flex flex-col">
            <StatusBar light />
            <div className="bg-[#003d7c] h-[20%] pt-14 px-6 flex flex-col items-start shrink-0">
              <button onClick={() => setCurrentView('login')} className="p-1"><ChevronLeft className="text-white w-8 h-8" /></button>
              <h2 className="text-white text-3xl font-serif font-bold mt-4 w-full text-center">Forgot Password?</h2>
            </div>
            <div className="flex-1 pt-12 flex flex-col items-center overflow-y-auto">
              <InputField placeholder="Enter Your Email or Mobile Number" />
              <button className="w-[45%] py-3 bg-[#003d7c] text-white rounded-full font-bold text-lg shadow-xl mb-4">Send Code</button>
              <p className="text-black font-bold mb-10">Resend code after: <span className="text-[#003d7c]">22:15</span></p>
              <InputField placeholder="Enter OTP Code" />
              <InputField placeholder="New Password" type="password" />
              <InputField placeholder="Confirm Password" type="password" />
              <button onClick={() => setCurrentView('login')} className="w-[80%] py-4 bg-[#003d7c] text-white rounded-full font-bold text-xl shadow-xl mt-8 mb-10">Change Password</button>
            </div>
          </div>
        );

      case 'dashboard':
        const { dateStr, dayName } = formatDate(currentTime);
        return (
          <div className="h-full bg-white flex flex-col overflow-hidden">
            <StatusBar light />
            <header className="bg-[#003d7c] text-white px-5 pt-12 pb-5 flex flex-col shadow-lg shrink-0">
              <div className="flex items-center justify-between w-full mb-4">
                <div className="flex items-center space-x-4">
                   <button className="p-1"><Menu className="w-7 h-7" /></button>
                   <button className="p-1"><Languages className="w-7 h-7" /></button>
                </div>
                <div className="flex items-center space-x-4">
                   <button onClick={() => setCurrentView('my_bookings')} className="bg-white text-[#003d7c] w-6 h-6 flex items-center justify-center rounded-sm text-[10px] font-bold">B.</button>
                   <button onClick={() => setCurrentView('notifications')}><Bell className="w-7 h-7" /></button>
                   <button onClick={() => setCurrentView('profile')}><User className="w-7 h-7" /></button>
                </div>
              </div>
              <h1 className="text-[40px] font-serif font-bold tracking-tight text-center">SmartTrack</h1>
            </header>

            <div className="bg-[#003d7c] mx-5 mt-4 py-3 px-4 rounded-sm flex justify-between items-center text-white shadow-md shrink-0">
              <div className="text-[12px] font-bold uppercase leading-tight">
                {dateStr}<br />({dayName})
              </div>
              <div className="text-[18px] font-black">{formatTime(currentTime)}</div>
            </div>

            <div className="flex-1 grid grid-cols-2 gap-5 p-6 mb-4 overflow-y-auto">
              {[
                { 
                  label: 'Bus Schedule', 
                  customIcon: <FrontBusIcon className="w-14 h-14" color="black" />, 
                  view: 'find_buses' 
                },
                { 
                  label: 'Ticket Prices', 
                  customIcon: <Ticket className="w-14 h-14 text-black" />,
                  view: 'ticket_prices' 
                },
                { 
                  label: 'Reserve Bus Seats', 
                  customIcon: (
                    <svg viewBox="0 0 100 100" className="w-14 h-14 text-black" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M25 20 C 30 15, 55 15, 55 40 L 55 70 C 55 85, 50 90, 25 90 L 30 90" strokeWidth="4" />
                      <path d="M55 70 L 90 73 C 95 73, 95 87, 90 87 L 35 85 C 30 85, 25 80, 25 70 L 25 20" strokeWidth="4" />
                      <path d="M25 70 L 15 73 C 10 73, 10 87, 15 87 L 25 85" strokeWidth="4" />
                    </svg>
                  ),
                  view: 'reserve_seats' 
                },
                { 
                  label: 'Purching\nE - Tickets', 
                  customIcon: (
                    <div className="relative">
                      <Smartphone className="w-14 h-14 text-black" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-sm p-[2px]">
                        <Scan className="w-6 h-6 text-black" />
                      </div>
                    </div>
                  ),
                  view: 'eticket' 
                },
                { 
                  label: 'Live Bus Tracking', 
                  customIcon: (
                    <div className="relative flex flex-col items-center justify-center grayscale">
                       <MapIcon className="w-14 h-14 text-black" />
                       <MapPin className="w-6 h-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[80%] text-black fill-black" />
                       <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-sm">
                          <BusFront className="w-5 h-5 text-black" />
                       </div>
                    </div>
                  ),
                  view: 'find_live' 
                },
                { 
                  label: 'Bus Alerts &\nNotifications', 
                  customIcon: (
                    <div className="relative flex flex-col items-center justify-center grayscale">
                      <MessageSquare className="w-14 h-14 text-black fill-black/10" />
                      <Bell className="w-6 h-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-black fill-black" />
                      <div className="absolute top-0 -right-1 bg-black w-3 h-3 rounded-full border border-white"></div>
                    </div>
                  ), 
                  view: 'notifications' 
                },
              ].map((item, i) => (
                <button 
                  key={i}
                  onClick={() => setCurrentView(item.view as View)}
                  className="bg-white rounded-[2rem] shadow-[0_10px_20px_rgba(0,0,0,0.06)] border-2 border-black flex flex-col items-center justify-center p-4 space-y-3 active:scale-[0.96] transition-all"
                >
                  <div className="text-black">
                    {item.customIcon}
                  </div>
                  <span className="text-[14px] font-bold text-center leading-[1.2] whitespace-pre-line text-[#003d7c]">
                    {item.label}
                  </span>
                </button>
              ))}
              <div className="col-span-2 h-10"></div>
            </div>
          </div>
        );

      case 'find_buses':
      case 'ticket_prices':
      case 'reserve_seats':
      case 'find_live':
        const titles: Record<string, string> = {
            find_buses: 'Find Buses',
            ticket_prices: 'Ticket Prices',
            reserve_seats: 'Reserve Bus Seats',
            find_live: 'Find Live Buses'
        };
        const nextViews: Record<string, View> = {
            find_buses: 'timetable',
            ticket_prices: 'price_list',
            reserve_seats: 'booking_list',
            find_live: 'tracking_list'
        };
        return (
          <div className="h-full bg-white flex flex-col relative overflow-hidden">
            <StatusBar light />
            <Header title={titles[currentView]} backView="dashboard" onNavigate={setCurrentView} />
            
            <div className="flex-1 flex flex-col items-center pt-10 px-6 overflow-y-auto">
              <div className="w-full relative shrink-0">
                <button 
                  onClick={swapLocations}
                  className="absolute right-[24px] top-[74px] z-30 flex flex-col items-center justify-center hover:opacity-70 transition-opacity active:scale-95"
                >
                  <ArrowUpDown className="w-8 h-8 text-black stroke-[3]" />
                </button>

                <InputField 
                  placeholder="From............." 
                  icon={Navigation} 
                  rightIcon={ChevronDown} 
                  className="!mb-14" 
                  value={fromLocation}
                  onChange={(e: any) => setFromLocation(e.target.value)}
                />
                
                <InputField 
                  placeholder="To............." 
                  icon={MapPin} 
                  rightIcon={ChevronDown} 
                  className="!mb-20" 
                  value={toLocation}
                  onChange={(e: any) => setToLocation(e.target.value)}
                />
              </div>
              
              <InputField 
                placeholder="Bus Type" 
                icon={BusFront} 
                rightIcon={ChevronDown} 
                className="!mb-12 shrink-0" 
                readOnly
                value={selectedBusType === BusType.ALL ? 'Bus Type' : selectedBusType}
                onClick={() => setIsBusTypeModalOpen(true)}
              />
              
              {(currentView !== 'ticket_prices') && (
                <div className="w-full px-4 mb-12 relative shrink-0">
                  <div className="relative group transition-all duration-300 transform hover:brightness-95 rounded-full overflow-hidden">
                    <input 
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full py-5 px-16 rounded-full border-none bg-white shadow-[0_8px_15px_rgba(0,0,0,0.12)] text-[#003d7c] text-[18px] font-serif font-bold focus:outline-none placeholder:text-[#888] appearance-none cursor-pointer"
                    />
                    <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-[#003d7c] w-7 h-7 stroke-[1.5]" />
                  </div>
                </div>
              )}
              
              <div className="mt-8 w-full flex justify-center mb-6 shrink-0">
                <button 
                  onClick={() => setCurrentView(nextViews[currentView])} 
                  className="w-[75%] py-4 bg-[#003d7c] text-white rounded-full font-serif font-bold text-2xl shadow-xl active:scale-95 transition-transform"
                >
                  {currentView === 'reserve_seats' ? 'Next' : 'Find'}
                </button>
              </div>

              <Footer />
            </div>
          </div>
        );

      case 'timetable':
      case 'booking_list':
      case 'tracking_list':
        const titleMap = { 
          timetable: 'Bus Time Table', 
          booking_list: 'Booking', 
          tracking_list: 'Live Bus Tracking' 
        };
        return (
          <div className="h-full bg-white flex flex-col overflow-hidden">
            <StatusBar light />
            <Header 
              title={titleMap[currentView as keyof typeof titleMap]} 
              backView={currentView === 'tracking_list' ? 'find_live' : (currentView === 'booking_list' ? 'reserve_seats' : 'find_buses')} 
              onNavigate={setCurrentView}
            />
            <div className="flex-1 overflow-y-auto w-full">
               <div className="p-4 space-y-4">
                  {currentView === 'timetable' && (
                    <div className="bg-white border-2 border-black rounded-[30px] p-4 flex justify-between items-center shadow-lg">
                      <div>
                        <div className="flex items-center space-x-2 font-bold text-lg">
                          <ModernBusIcon className="w-6 h-6" />
                          <span>Colombo</span>
                          <ChevronRight className="w-4 h-4" />
                          <span>Kandy</span>
                        </div>
                        <p className="text-xs font-bold mt-1">{selectedDate || formatDate(currentTime).dateStr}</p>
                      </div>
                      <p className="font-bold text-lg">{formatTime(currentTime)}</p>
                    </div>
                  )}
                  {MOCK_BUSES.map(bus => (
                    <div key={bus.id} className="bg-white border-2 border-black rounded-[30px] p-4 shadow-lg">
                        <div className="flex justify-between items-center border-b border-gray-300 pb-2 mb-2">
                          <div className="flex items-center space-x-2 font-bold">
                            <ModernBusIcon className="w-5 h-5" />
                            <span>{bus.number}</span>
                          </div>
                          <span className="font-bold">{bus.departureTime}</span>
                        </div>
                        <div className="flex justify-between items-center mb-4">
                          <div className="text-center">
                            <p className="font-bold">{bus.from}</p>
                            <p className="text-[10px] font-bold">{bus.departureTime}</p>
                            <p className="text-[8px] text-gray-500 font-bold">Departed</p>
                          </div>
                          <div className="flex-1 flex flex-col items-center px-4">
                            <p className="text-[10px] font-bold">146 KM</p>
                            <div className="w-full h-px bg-black relative">
                                <div className="absolute left-0 -top-[2px] w-1.5 h-1.5 rounded-full bg-black"></div>
                                <div className="absolute right-0 -top-[2px] w-1.5 h-1.5 rounded-full bg-black"></div>
                            </div>
                            <p className="text-[8px] font-bold">{bus.duration}</p>
                          </div>
                          <div className="text-center">
                            <p className="font-bold">{bus.to}</p>
                            <p className="text-[10px] font-bold">{bus.arrivalTime}</p>
                            <p className="text-[8px] text-gray-500 font-bold">Arriving In</p>
                          </div>
                        </div>
                        {currentView !== 'timetable' && (
                          <div className="flex justify-center">
                            <button 
                              onClick={() => {
                                setSelectedBus(bus);
                                currentView === 'booking_list' ? setCurrentView('seat_selection') : setCurrentView('live_map')
                              }}
                              className="w-[60%] py-2 bg-[#003d7c] text-white rounded-full font-bold text-sm shadow-md"
                            >
                              {currentView === 'booking_list' ? 'Booking' : 'Live Location'}
                            </button>
                          </div>
                        )}
                    </div>
                  ))}
                  <button className="w-full text-center text-[#003d7c] font-bold mt-4">See More</button>
               </div>
               <Footer />
            </div>
          </div>
        );

      case 'price_list':
        const ticketPrices = [
          { type: BusType.SEMI_LUXURY, price: '600.00' },
          { type: BusType.LUXURY, price: '1000.00' },
          { type: BusType.SUPER_LUXURY, price: '1200.00' }
        ];
        
        const filteredPrices = selectedBusType === BusType.ALL 
          ? ticketPrices 
          : ticketPrices.filter(p => p.type === selectedBusType);

        return (
          <div className="h-full bg-white flex flex-col relative overflow-hidden">
            <StatusBar light />
            <Header title="Bus Ticket Prices" backView="ticket_prices" onNavigate={setCurrentView} />
            <div className="flex-1 overflow-y-auto">
               <div className="p-6 space-y-6">
                <div className="w-full flex justify-center">
                  <button 
                    onClick={() => setIsBusTypeModalOpen(true)}
                    className="w-[80%] py-3 border border-gray-300 rounded-full px-6 flex justify-between items-center active:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold text-[#003d7c]">Bus Type : {selectedBusType === BusType.ALL ? 'ALL' : selectedBusType}</span>
                    <ChevronRight className="rotate-90 text-[#003d7c]" />
                  </button>
                </div>
                
                {filteredPrices.map((item, i) => (
                  <div key={i} className="bg-white border-2 border-black rounded-[30px] p-5 shadow-lg">
                    <p className="font-serif font-bold text-lg mb-2 border-b border-gray-300 pb-1">{item.type}</p>
                    <div className="flex justify-between items-center font-bold text-lg">
                      <span>Colombo</span>
                      <ChevronRight className="w-6 h-6" />
                      <span>Kandy</span>
                    </div>
                    <p className="text-[#003d7c] font-bold text-xl mt-1">Rs. {item.price}</p>
                  </div>
                ))}
                
                <p className="w-full text-center text-lg pt-4 text-gray-800">Distance : 146 KM</p>
              </div>
              <Footer />
            </div>
          </div>
        );

      case 'seat_selection':
        const rows = [
          ['01', '02', '03', '04'],
          ['05', '06', '07', '08'],
          ['09', '10', '11', '12'],
          ['13', '14', '15', '16'],
          ['17', '18', '19', '20'],
          ['21', '22', '23', '24'],
          ['25', '26', '27', '28'],
          ['29', '30', '31', '32'],
          ['33', '34', '35', '36'],
        ];

        const getSeatStatus = (num: string) => {
          const booked = ['01', '02', '03', '04', '05', '07', '08', '09', '17', '18', '24', '25'];
          const counter = ['10', '11', '12', '19', '20', '21', '22', '27', '28'];
          const processing = ['14', '35'];
          
          if (booked.includes(num)) return 'booked';
          if (counter.includes(num)) return 'counter';
          if (processing.includes(num)) return 'processing';
          return 'available';
        };

        const renderSeat = (num: string) => {
          const status = getSeatStatus(num);
          const isSelected = selectedSeat === num;
          
          let bgColor = 'bg-white';
          if (status === 'booked') bgColor = 'bg-[#eb6a6a]';
          if (status === 'counter') bgColor = 'bg-[#f5b300]';
          if (status === 'processing') bgColor = 'bg-[#28a745]';
          if (isSelected) bgColor = 'bg-[#003d7c]';

          return (
            <button
              key={num}
              onClick={() => status === 'available' && setSelectedSeat(num)}
              className={`w-10 h-10 border-2 border-black/10 rounded-sm flex items-center justify-center text-[11px] font-bold transition-all shadow-sm
                ${bgColor} ${isSelected ? 'text-white scale-110 shadow-md border-white/20' : 'text-black'}`}
              style={{ fontFamily: 'serif' }}
            >
              {num}
            </button>
          );
        };

        return (
          <div className="h-full bg-white flex flex-col overflow-hidden">
            <StatusBar light />
            <Header title="Seat Selection" backView="booking_list" onNavigate={setCurrentView} />
            <div className="flex-1 overflow-y-auto p-4 flex flex-col items-center w-full">
              <div className="bg-white border-2 border-black rounded-[25px] p-4 w-full flex justify-between items-center shadow-md mb-6 shrink-0">
                <div className="text-[10px] font-bold leading-tight">
                  <p>From:</p><p className="text-sm">Colombo</p>
                  <p className="mt-1">Date:</p><p className="text-sm">{selectedDate || 'Select Date'}</p>
                  <p className="mt-1">Time:</p><p className="text-sm">04.30 AM</p>
                </div>
                <ChevronRight className="w-10 h-10" />
                <div className="text-[10px] font-bold leading-tight">
                  <p>To:</p><p className="text-sm">Kandy</p>
                  <p className="mt-1">Date:</p><p className="text-sm">{selectedDate || 'Select Date'}</p>
                  <p className="mt-1">Time:</p><p className="text-sm">07.00 AM</p>
                </div>
                <div className="h-20 w-px bg-black/20"></div>
                <div className="text-[10px] font-bold leading-tight">
                  <p className="text-sm">Rs. {selectedBus?.price || '1200'}.00</p>
                  <p className="mt-1 font-bold">Distance: 146 KM</p>
                  <p className="mt-1">Available Seats:</p><p className="text-lg text-center">{selectedBus?.availableSeats || '20'}</p>
                </div>
              </div>

              <div className="flex space-x-6 w-full max-w-[350px] px-2">
                <div className="bg-[#ebf4ff] border-2 border-black rounded-lg p-4 shadow-xl flex-1 flex flex-col relative min-h-[580px]">
                  <div className="absolute top-4 right-4">
                    <SteeringWheelIcon className="w-12 h-12" />
                  </div>

                  <div className="mt-16 space-y-2 flex flex-col items-center">
                    {rows.map((row, idx) => (
                      <div key={idx} className="flex justify-between w-full px-2">
                        <div className="flex space-x-1.5">
                          {renderSeat(row[0])}
                          {renderSeat(row[1])}
                        </div>
                        <div className="w-4"></div>
                        <div className="flex space-x-1.5">
                          {renderSeat(row[2])}
                          {renderSeat(row[3])}
                        </div>
                      </div>
                    ))}

                    <div className="flex justify-between w-full px-2 pt-2">
                      <div className="flex space-x-1.5">
                        {renderSeat('37')}
                        {renderSeat('38')}
                      </div>
                      {renderSeat('39')}
                      <div className="flex space-x-1.5">
                        {renderSeat('40')}
                        {renderSeat('41')}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col space-y-4 pt-20 shrink-0">
                  {[
                    { label: 'Available', color: 'bg-white' },
                    { label: 'Counter', color: 'bg-[#f5b300]' },
                    { label: 'Booked', color: 'bg-[#eb6a6a]' },
                    { label: 'Processing', color: 'bg-[#28a745]' },
                    { label: 'Selected', color: 'bg-[#003d7c]' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <div className={`w-3.5 h-3.5 rounded-sm border border-gray-400 ${item.color}`}></div>
                      <span className="text-[10px] font-bold text-[#003d7c]">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="w-full flex justify-between items-center px-6 mt-6 shrink-0">
                 <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold">Seat No:</span>
                    <div className={`px-5 py-1.5 rounded-full font-bold text-xs shadow-inner transition-all ${selectedSeat ? 'bg-[#003d7c] text-white border border-[#003d7c]' : 'bg-blue-50 border border-blue-200 text-blue-400'}`}>
                      {selectedSeat || 'Select'}
                    </div>
                 </div>
                 <span className="text-[10px] font-bold text-[#003d7c]">Bus No: {selectedBus?.number || 'ND-2106'}</span>
              </div>

              <button 
                onClick={() => setCurrentView('payment')} 
                className={`w-[85%] py-4 rounded-full font-bold text-xl shadow-xl mt-6 mb-12 transition-all shrink-0 active:scale-95 ${selectedSeat ? 'bg-[#003d7c] text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                disabled={!selectedSeat}
              >
                Booking
              </button>
            </div>
          </div>
        );

      case 'payment':
        return (
          <div className="h-full bg-white flex flex-col">
            <StatusBar light />
            <Header title="Payment" backView="seat_selection" onNavigate={setCurrentView} />
            <div className="p-4 overflow-y-auto pb-10">
              <div className="bg-white border-2 border-black rounded-[25px] p-6 shadow-md mb-8 flex justify-between shrink-0">
                <div className="text-[12px] font-bold leading-relaxed">
                  <p className="text-gray-400">From:</p><p className="text-lg">Colombo</p>
                  <p className="text-gray-400 mt-2">To:</p><p className="text-lg">Kandy</p>
                  <p className="text-gray-400 mt-2">Date:</p><p className="text-lg">{selectedDate || 'Select Date'}</p>
                </div>
                <div className="h-full w-px bg-black/20 mx-4"></div>
                <div className="text-[12px] font-bold leading-relaxed">
                  <p className="text-gray-400">Total Amount:</p><p className="text-lg">Rs. {selectedBus?.price || '1200'}.00</p>
                  <p className="text-gray-400 mt-2">Seat No:</p><p className="text-lg">{selectedSeat}</p>
                  <p className="text-gray-400 mt-2">Bus No:</p><p className="text-lg">{selectedBus?.number || 'ND-2106'}</p>
                </div>
              </div>
              <div className="space-y-4 flex flex-col items-center">
                <InputField placeholder="Name" />
                <InputField placeholder="Email Address" />
                <InputField placeholder="Mobile Number" />
                <InputField placeholder="NIC Number" />
                
                <p className="font-serif font-bold text-2xl mt-4 shrink-0">Enter Your card Details</p>
                
                <InputField placeholder="Card Number" />
                
                <div className="w-full px-4 flex justify-between items-center mb-10 shrink-0">
                  <div className="hover:scale-110 transition-transform cursor-pointer shadow-sm rounded overflow-hidden"><VisaIcon /></div>
                  <div className="hover:scale-110 transition-transform cursor-pointer shadow-sm rounded overflow-hidden"><MastercardIcon /></div>
                  <div className="hover:scale-110 transition-transform cursor-pointer shadow-sm rounded overflow-hidden"><EzCashIcon /></div>
                  <div className="hover:scale-110 transition-transform cursor-pointer shadow-sm rounded overflow-hidden"><McashIcon /></div>
                  <div className="hover:scale-110 transition-transform cursor-pointer shadow-sm rounded overflow-hidden"><LankaQrIcon /></div>
                </div>

                <InputField placeholder="Cardholder Name" />
                <InputField placeholder="Expiry Date: MM/YY" />
                
                <div className="w-full px-4 flex items-center space-x-3 shrink-0 mt-2">
                  <div className="w-[35%]">
                    <InputField 
                      placeholder="CVV" 
                      className="!px-0 !mb-0" 
                      hideRightIcon 
                      minimal
                      type="number"
                    />
                  </div>
                  <button 
                    onClick={onHandlePayment} 
                    className="flex-1 h-[62px] bg-[#003d7c] text-white rounded-full font-bold text-2xl shadow-xl active:scale-95 transition-transform uppercase tracking-wider flex items-center justify-center"
                  >
                    Pay
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'otp_verify':
        return (
          <div className="h-full bg-white flex flex-col">
            <StatusBar light />
            <Header title="OTP Verification" backView="payment" onNavigate={setCurrentView} />
            <div className="flex-1 flex flex-col items-center pt-20 px-10 overflow-y-auto">
              <p className="text-center font-bold text-xl leading-relaxed mb-10 shrink-0"> We will send you one time password to your email address</p>
              <div className="flex space-x-3 mb-16 shrink-0">
                {Array.from({length: 6}).map((_, i) => (
                  <div key={i} className="w-10 h-10 border-2 border-blue-400 rounded-lg bg-white shadow-inner"></div>
                ))}
              </div>
              <div className="mb-16 shrink-0">
                 <div className="relative w-32 h-40 bg-gradient-to-b from-blue-400 to-blue-600 rounded-2xl flex flex-col items-center justify-center text-white shadow-xl">
                    <p className="font-black text-2xl">OTP</p>
                    <div className="flex space-x-1 mt-2">
                       {Array.from({length: 5}).map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-white rounded-full"></div>)}
                    </div>
                    <div className="w-10 h-1 bg-white/30 rounded-full mt-10"></div>
                 </div>
              </div>
              <button onClick={() => setCurrentView('confirmation')} className="w-[80%] py-4 bg-[#003d7c] text-white rounded-full font-bold text-xl shadow-xl shrink-0 mb-8">Submit</button>
              <Footer />
            </div>
          </div>
        );

      case 'confirmation':
        return (
          <div className="h-full bg-white flex flex-col">
            <StatusBar light />
            <Header title="Booking Confirmation" backView="dashboard" onNavigate={setCurrentView} />
            <div className="flex-1 flex flex-col items-center pt-20 px-8 overflow-y-auto">
              <div className="w-64 h-64 border-4 border-gray-100 rounded-[3rem] shadow-xl flex items-center justify-center mb-10 overflow-hidden relative shrink-0">
                <div className="bg-gradient-to-tr from-green-50 to-white w-full h-full flex items-center justify-center">
                  <div className="relative">
                    <div className="w-32 h-20 border-4 border-green-400/30 rounded-lg absolute -top-10 -left-10"></div>
                    <div className="w-40 h-28 border-4 border-green-400 rounded-xl flex items-center justify-center bg-white shadow-lg">
                       <CheckCircle className="w-16 h-16 text-green-400" />
                    </div>
                  </div>
                </div>
              </div>
              <p className="font-serif font-bold text-3xl mb-2 shrink-0">Thank you !</p>
              <p className="font-bold text-gray-800 mb-14 shrink-0">Payment Successfully</p>
              <button onClick={() => setCurrentView('dashboard')} className="w-[60%] py-4 bg-[#003d7c] text-white rounded-full font-bold text-xl shadow-xl mb-6 uppercase shrink-0">Home</button>
              <button onClick={() => setCurrentView('eticket')} className="w-[80%] py-4 bg-[#003d7c] text-white rounded-full font-bold text-xl shadow-xl mb-10 shrink-0">My E-Ticket</button>
            </div>
          </div>
        );

      case 'eticket':
        return (
          <div className="h-full bg-white flex flex-col">
            <StatusBar light />
            <Header title="My E-Ticket" backView="dashboard" onNavigate={setCurrentView} />
            <div className="flex-1 overflow-y-auto">
              {isPaymentComplete ? (
                <div className="p-4 space-y-5 animate-in fade-in duration-500">
                  <div className="bg-white border-2 border-black rounded-[25px] p-6 shadow-md relative">
                     <button className="absolute top-4 right-4 p-2 text-[#003d7c] hover:bg-blue-50 rounded-full transition-colors active:scale-95">
                        <Share2 className="w-6 h-6" />
                     </button>
                     <div className="space-y-4">
                        <div className="flex items-center space-x-3 font-bold text-xl text-[#003d7c]">
                           <ModernBusIcon className="w-7 h-7" />
                           <div className="flex items-center space-x-2">
                             <span>Colombo</span>
                             <ArrowRight className="w-5 h-5" />
                             <span>Kandy</span>
                           </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 border-t border-black/10 pt-4">
                           <div>
                              <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Bus Number</p>
                              <p className="font-bold text-sm">{selectedBus?.number || 'ND-2106'}</p>
                           </div>
                           <div>
                              <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Paid Time</p>
                              <p className="font-bold text-sm">{paymentTime || formatTime(currentTime)}</p>
                           </div>
                           <div>
                              <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Date</p>
                              <p className="font-bold text-sm">{selectedDate || formatDate(currentTime).dateStr}</p>
                           </div>
                           <div className="text-right flex items-end justify-end">
                              <CheckCircle className="w-5 h-5 text-green-500" />
                              <span className="text-[10px] font-bold text-green-500 ml-1 uppercase">Confirmed</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="bg-white border-2 border-black rounded-[40px] p-8 shadow-lg flex flex-col items-center">
                     <div className="w-full flex justify-between mb-4 h-32">
                        <div className="space-y-3 font-bold text-sm">
                           <p className="text-gray-400 text-xs">Total Amount:</p><p>Rs. {selectedBus?.price || '1200'}.00</p>
                           <p className="text-gray-400 text-xs mt-2">Ticket ID:</p><p>231012</p>
                           <p className="text-gray-400 text-xs mt-2">Arrival</p><p>04.30 AM</p>
                        </div>
                        <div className="w-px bg-black h-full mx-2"></div>
                        <div className="space-y-3 font-bold text-sm text-right">
                           <p className="text-gray-400 text-xs">Bus No:</p><p>{selectedBus?.number || 'ND-2106'}</p>
                           <p className="text-gray-400 text-xs mt-2">Seat No:</p><p>{selectedSeat || '32'}</p>
                           <p className="text-gray-400 text-xs mt-2">Departure</p><p>07.00 AM</p>
                        </div>
                     </div>
                     <p className="font-bold text-sm border-t border-black/10 pt-4 w-full text-center">Distance: 146 KM</p>
                  </div>

                  <div className="flex flex-col items-center pt-4">
                     <QrCode className="w-32 h-32" />
                     <button 
                      onClick={handleDownload}
                      className="w-[70%] py-4 bg-[#003d7c] text-white rounded-full font-bold text-xl shadow-xl mt-6 active:scale-95 transition-transform"
                     >
                       Download
                     </button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-10 text-center h-[60vh]">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <Inbox className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#003d7c] mb-2">No Booking</h3>
                  <p className="text-gray-500 font-bold text-sm mb-10">
                    You haven't made any recent bookings. Please purchase a ticket to view it here.
                  </p>
                  <button 
                    onClick={() => setCurrentView('reserve_seats')}
                    className="w-full py-4 bg-[#003d7c] text-white rounded-full font-bold text-lg shadow-lg active:scale-95 transition-transform"
                  >
                    Book a Ticket Now
                  </button>
                </div>
              )}
              <Footer />
            </div>
          </div>
        );

      case 'live_map':
        return (
          <div className="h-full bg-white flex flex-col relative overflow-hidden">
            <StatusBar light />
            <header className="bg-[#003d7c] text-white pt-10 pb-4 px-5 flex flex-col shadow-lg shrink-0 z-50">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-4">
                  <button onClick={() => setCurrentView('tracking_list')} className="p-1"><ChevronLeft className="w-6 h-6" /></button>
                  <button onClick={() => setCurrentView('dashboard')} className="p-1"><Home className="w-6 h-6" /></button>
                </div>
              </div>
              <h1 className="text-2xl font-serif font-bold text-center">Live Location</h1>
              {/* Header title updated back to "Live Location" as requested */}
            </header>
            
            <div className="flex-1 flex flex-col overflow-hidden relative">
               {/* Summary box removed as per "top box remove" instruction */}
               <div className="flex-1 bg-sky-100 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ 
                    backgroundImage: 'radial-gradient(#003d7c 0.5px, transparent 0.5px)', 
                    backgroundSize: '20px 20px' 
                  }}></div>
                  <div className="absolute top-[20%] right-[30%] text-gray-500 font-bold opacity-50 text-xs italic">Madurai</div>
                  <div className="absolute top-[35%] left-[40%] text-gray-800 font-black text-2xl drop-shadow-lg opacity-30">Sri Lanka</div>
                  
                  <div className="absolute top-[45%] left-[45%] z-20">
                    <div className="relative">
                       <div className="w-10 h-10 bg-[#003d7c] rounded-full flex items-center justify-center shadow-2xl ring-4 ring-[#003d7c]/20 animate-bounce">
                         <BusFront className="w-6 h-6 text-white" />
                       </div>
                       <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-3 py-1 rounded-full shadow-lg border border-gray-100">
                         <p className="text-[10px] font-black text-[#003d7c] uppercase">{selectedBus?.number || 'ND-2106'}</p>
                       </div>
                    </div>
                  </div>
                  
                  <div className="absolute top-[45%] left-[30%] opacity-40">
                    <div className="w-3 h-3 bg-black rounded-full ring-4 ring-black/20"></div>
                    <p className="text-[10px] font-bold text-black mt-1">Colombo</p>
                  </div>
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Google_Maps_Icon.svg/1200px-Google_Maps_Icon.svg.png" className="absolute bottom-4 left-4 w-12 grayscale opacity-50" />
               </div>
            </div>

            <div className="bg-white p-6 shadow-[0_-10px_30px_rgba(0,0,0,0.1)] rounded-t-[40px] flex flex-col items-center shrink-0 z-50">
              <div className="w-full flex justify-between items-center mb-6">
                 <div>
                   <p className="font-bold text-2xl">{selectedBus?.number || 'ND-2106'}</p>
                   <p className="text-gray-500 font-bold">{selectedBus?.name || 'NCG Express'}</p>
                 </div>
                 <div className="w-16 h-16 bg-blue-50 border-2 border-[#003d7c] rounded-2xl flex items-center justify-center">
                    {/* Silhouette bus icon for NCG Express as requested */}
                    <FrontBusIcon className="w-10 h-10 text-[#003d7c]" color="#003d7c" />
                 </div>
              </div>
              <div className="bg-white border-2 border-black rounded-[30px] p-4 w-full shadow-lg mb-6">
                 <div className="flex justify-between items-center font-bold text-2xl mb-4">
                    <span>Colombo</span>
                    <ChevronRight className="w-8 h-8" />
                    <span>Kandy</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <div className="text-center">
                       <p className="font-bold text-lg">04.30 AM</p>
                       <p className="text-xs text-gray-500 font-bold uppercase">Departed</p>
                    </div>
                    <div className="flex-1 flex flex-col items-center px-4">
                       <p className="text-[10px] font-bold">146 KM</p>
                       <div className="w-full h-[2px] bg-black"></div>
                       <p className="text-[10px] font-bold">02h 30m</p>
                    </div>
                    <div className="text-center">
                       <p className="font-bold text-lg">07.00 AM</p>
                       <p className="text-xs text-gray-500 font-bold uppercase">Arriving In</p>
                    </div>
                 </div>
              </div>
              <div className="w-full grid grid-cols-2 border-2 border-black overflow-hidden mb-6 rounded-lg">
                 <div className="p-3 border-r-2 border-black text-center">
                   <p className="text-sm font-bold uppercase text-gray-400">Distance</p>
                   <p className="text-xl font-black">146 KM</p>
                 </div>
                 <div className="p-3 text-center">
                   <p className="text-sm font-bold uppercase text-gray-400">Route No</p>
                   <p className="text-xl font-black">001</p>
                 </div>
              </div>
              <Footer />
            </div>
          </div>
        );

      case 'notifications':
        const displayedNotifications = showAllNotifications ? notifications : notifications.slice(0, 3);
        return (
          <div className="h-full bg-white flex flex-col">
            <StatusBar light />
            <Header title="Bus Alerts & Notifications" backView="dashboard" onNavigate={setCurrentView} />
            <div className="flex-1 overflow-y-auto">
              <div className="p-4 space-y-6">
                <div className="flex justify-between items-center pl-2">
                   <p className="font-bold text-sm">Notifications</p>
                   {!showAllNotifications && notifications.length > 3 && (
                     <span className="bg-[#003d7c] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">Latest 3</span>
                   )}
                </div>
                
                {displayedNotifications.map((notif, i) => (
                  <div key={notif.id} className={`bg-white border-2 border-black rounded-[30px] p-5 shadow-lg relative ${i === 0 && notif.title === 'Download complete' ? 'border-[#003d7c] bg-blue-50/30 animate-in fade-in slide-in-from-top-4' : ''}`}>
                     <div className="flex justify-between items-center mb-2">
                        <p className="font-serif font-bold text-xl capitalize">{notif.type}</p>
                        {notif.type === 'alert' ? <AlertTriangle className="w-6 h-6 text-red-500" /> : <Bell className="w-6 h-6 text-[#003d7c]" />}
                     </div>
                     <p className="font-bold mb-1">{notif.title}:</p>
                     <p className="text-xs font-bold text-gray-700 leading-relaxed mb-4">
                       {notif.message}
                     </p>
                     <div className="flex justify-between text-[10px] font-bold text-gray-400">
                        <span>{notif.time}</span>
                        <span>{notif.date}</span>
                     </div>
                  </div>
                ))}

                {!showAllNotifications && notifications.length > 3 && (
                  <button 
                    onClick={() => setShowAllNotifications(true)}
                    className="w-full py-4 border-2 border-dashed border-[#003d7c] text-[#003d7c] rounded-[30px] font-bold text-sm active:bg-blue-50 transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>See More</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                )}

                {showAllNotifications && (
                   <button 
                    onClick={() => setShowAllNotifications(false)}
                    className="w-full py-4 text-[#003d7c] font-bold text-sm active:opacity-50"
                  >
                    Show Less
                  </button>
                )}
              </div>
              <Footer />
            </div>
          </div>
        );

      case 'my_bookings':
        return (
          <div className="h-full bg-white flex flex-col">
            <StatusBar light />
            <Header title="My Bookings" backView="dashboard" onNavigate={setCurrentView} />
            <div className="flex-1 overflow-y-auto">
              <div className="p-4 space-y-8">
                {['Today', '20 January', '16 January'].map((date, i) => (
                  <div key={i} className="space-y-4">
                    <p className="font-bold text-sm pl-2">{date}</p>
                    <div className="bg-white border-2 border-black rounded-[35px] p-6 shadow-lg relative">
                      <div className="flex justify-between items-center border-b border-black/10 pb-4 mb-4">
                        <div className="flex items-center space-x-2 font-bold text-xl">
                           <span>Colombo</span>
                           <ChevronRight className="w-5 h-5" />
                           <span>{i === 2 ? 'Matara' : 'Kandy'}</span>
                        </div>
                        <ModernBusIcon className="w-8 h-8" />
                      </div>
                      <div className="flex justify-between items-start">
                        <div className="space-y-2 font-bold text-xs">
                          <p className="text-gray-400">Date: {i === 0 ? '2026-01-26' : i === 1 ? '2026-01-20' : '2026-01-18'}</p>
                          <p className="text-gray-400">({i === 0 ? 'Monday' : i === 1 ? 'Tuesday' : 'Sunday'})</p>
                          <p className="mt-4">Time: {i === 2 ? '06.50 PM' : '04.30 PM'}</p>
                        </div>
                        <div className="h-20 w-px bg-black/10 mx-2"></div>
                        <div className="space-y-2 font-bold text-xs text-right">
                          <p className="text-lg">Rs. {i === 2 ? '1100.00' : '1200.00'}</p>
                          <p>Bus No: ND - {i === 2 ? '4106' : '2106'}</p>
                          <p>Seat No: {i === 0 ? '32' : i === 1 ? '48' : '18'}</p>
                        </div>
                      </div>
                      <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 bg-white border border-black p-1 rounded-sm"><ChevronRight className="rotate-90 w-4 h-4" /></div>
                    </div>
                  </div>
                ))}
                <button className="w-full text-center text-[#003d7c] font-bold mt-4">See More</button>
              </div>
              <Footer />
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="h-full bg-white flex flex-col overflow-hidden">
            <StatusBar light />
            <div className="bg-[#003d7c] h-[35%] pt-14 px-6 flex flex-col shrink-0">
              <div className="flex justify-between w-full">
                <button onClick={() => setCurrentView('dashboard')} className="p-1"><ChevronLeft className="text-white w-8 h-8" /></button>
                <button className="p-1"><Settings className="text-white w-8 h-8" /></button>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center -mb-8">
                <h2 className="text-white text-4xl font-serif font-bold mb-8">My Profile</h2>
                <div className="flex items-center space-x-6">
                  <div className="w-24 h-24 bg-white rounded-full border-4 border-white shadow-xl flex items-center justify-center overflow-hidden">
                    <User className="w-16 h-16 text-gray-300" />
                  </div>
                  <div className="text-white space-y-1">
                    <p className="text-xl font-bold">User Name</p>
                    <p className="text-sm">Email Address</p>
                    <p className="bg-white text-[#003d7c] px-6 py-1 rounded-lg text-xs font-bold mt-2 shadow-md inline-block">Edit Profile</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 p-6 space-y-2 overflow-y-auto">
              {[
                { label: 'Personal Information', icon: User },
                { label: 'Payment Method', icon: CreditCard },
                { label: 'Booking History', icon: History },
                { label: 'Divider' },
                { label: 'Notification Settings', icon: Bell },
                { label: 'Change Password', icon: Smartphone },
                { label: 'Downloads', icon: Download },
                { label: 'Divider' },
                { label: 'Clear History', icon: Plus },
                { label: 'Help & Support', icon: MessageSquare },
                { label: 'Dark Mode', icon: Moon, toggle: true }
              ].map((item, i) => {
                if (item.label === 'Divider') return <div key={i} className="h-px bg-gray-200 my-4"></div>;
                return (
                  <button key={i} className="w-full flex items-center justify-between py-2 text-[#003d7c] active:opacity-50">
                    <div className="flex items-center space-x-4">
                      {item.icon && <item.icon className="w-6 h-6" />}
                      <span className="font-bold text-sm">{item.label}</span>
                    </div>
                    {item.toggle ? (
                      <div className="w-10 h-5 bg-gray-300 rounded-full relative p-0.5">
                        <div className="w-4 h-4 bg-white rounded-full shadow-md"></div>
                      </div>
                    ) : <ChevronRight className="w-5 h-5 text-black" />}
                  </button>
                );
              })}
              <button onClick={() => setCurrentView('welcome')} className="w-full flex items-center space-x-4 py-4 text-red-500 font-bold mt-4">
                <LogOut className="w-6 h-6" />
                <span>Log Out</span>
              </button>
              <Footer />
            </div>
          </div>
        );

      default:
        return <div className="p-20 text-center font-black">View Error</div>;
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center py-8 px-4 bg-[#0f172a] overflow-hidden">
      <div className="w-[375px] h-[812px] relative bg-white overflow-hidden shadow-2xl flex flex-col rounded-[3rem] border-[10px] border-gray-900 flex-shrink-0">
        <div className="flex-1 overflow-hidden relative flex flex-col h-full">
          {renderView()}
          {isBusTypeModalOpen && <BusTypeSelectionModal />}
        </div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-gray-800/20 rounded-full z-[1000]"></div>
      </div>
    </div>
  );
};

export default App;
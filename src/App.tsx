/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Compass, 
  Database, 
  ShieldAlert, 
  Code, 
  Smartphone, 
  Languages, 
  Sun, 
  Moon, 
  Bell, 
  PlusCircle, 
  MessageSquare, 
  User as UserIcon, 
  Home, 
  CircleDollarSign,
  Lock,
  X,
  CreditCard,
  Building,
  CheckCircle2,
  Trash2,
  BookmarkCheck,
  MapPin,
  Mic,
  MicOff,
  PhoneOff,
  ShieldCheck
} from "lucide-react";

import { Category, Condition, Product, User, Chat, Message, Review, Notification, Order, Report, CallRecord } from "./types";
import { mockUsers, mockProducts, mockChats, mockReviews, mockNotifications, mockOrders } from "./data";

// Import modular panels
import DevDocs from "./components/DevDocs";
import UserProfile from "./components/UserProfile";
import ListProductForm from "./components/ListProductForm";
import ChatScreen from "./components/ChatScreen";
import ProductDetails from "./components/ProductDetails";
import MarketplaceHome from "./components/MarketplaceHome";
import AdminPanel from "./components/AdminPanel";
import HelpCenterScreen from "./components/HelpCenterScreen";

// Multilingual dictionary object (English / Hindi)
const translations: { [lang: string]: { [key: string]: string } } = {
  en: {
    all: "All",
    search: "Search",
    electronics: "Electronics",
    vehicles: "Vehicles",
    furniture: "Furniture",
    clothes: "Clothes",
    property: "Property",
    books: "Books",
    trending: "Trending Feed",
    featured: "Featured",
    sponsored: "Sponsored",
    sellProduct: "Publish Listing",
    negotiateOffers: "Bargains & Chats",
    myProfile: "Account Profile",
    verified: "Shield Verified",
    getVerified: "Verify Me",
    myListings: "My Ad Listings",
    wishlist: "My Wishlist",
    myOrders: "Buyer Escrows",
    noListings: "You have no active ad listings. Press 'Publish' to start selling!",
    noWishlist: "Your favorited wishlists reside empty. Tap heart icon on products!",
    noOrders: "No secure milestone transfers documented yet.",
    title: "Product Title",
    description: "Item Description",
    price: "Price (INR)",
    category: "Select Category",
    condition: "State Condition",
    location: "Sourcing Geo Location",
    contactDetails: "Phone Credentials",
    delivery: "Courier shipping",
    pickup: "Self Pickup",
    paymentMethod: "Escrow Gateway",
    shippingAddress: "Logistics Address",
  },
  hi: {
    all: "सभी",
    search: "खोजें",
    electronics: "इलेक्ट्रॉनिक्स",
    vehicles: "गाड़ियां",
    furniture: "फर्नीचर",
    clothes: "कपड़े",
    property: "जायदाद",
    books: "पुस्तकें",
    trending: "ट्रेंडिंग उत्पाद",
    featured: "विशेष विज्ञापन",
    sponsored: "प्रायोजित",
    sellProduct: "नया विज्ञापन डालें",
    negotiateOffers: "सौदेबाजी और संदश",
    myProfile: "मेरी प्रोफाइल",
    verified: "सत्यापित सुरक्षा",
    getVerified: "वेरीफाई कराएं",
    myListings: "मेरे विज्ञापन",
    wishlist: "पसंदीदा सूची",
    myOrders: "एस्क्रो आर्डर",
    noListings: "आपके पास अभी कोई भी सक्रीय विज्ञापन नहीं है। सामान बेचने के लिए 'नया विज्ञापन' पर जाये!",
    noWishlist: "आपकी पसंदीदा सामान सूची खाली है। उत्पादों पर दिल का आइकॉन दबायें!",
    noOrders: "अभी तक कोई सुरक्षित एस्क्रो लेन-देन दर्ज नहीं किया गया है।",
    title: "उत्पाद का शीर्षक",
    description: "सामान का विवरण",
    price: "कीमत (INR)",
    category: "श्रेणी चुनें",
    condition: "सामान की स्थिति",
    location: "स्रोता स्थान",
    contactDetails: "फ़ोन नंबर दर्ज करें",
    delivery: "कूरियर होम डिलीवरी",
    pickup: "खुद काउंटर पिकअप",
    paymentMethod: "एस्क्रो भुगतान प्रणाली",
    shippingAddress: "पहुंचाने का पता",
  }
};

export default function App() {
  // Global View Configuration
  const [environmentMode, setEnvironmentMode] = useState<"phone" | "admin" | "docs">("phone");
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // States synchronized with localStorage database representation
  const [products, setProducts] = useState<Product[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [chats, setChats] = useState<Chat[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [callsList, setCallsList] = useState<CallRecord[]>([]);
  const [blockedUserIds, setBlockedUserIds] = useState<string[]>([]);

  // Active secure calling session parameters
  const [activeCallState, setActiveCallState] = useState<{ peerId: string; type: "dialing" | "connected" | "incoming" } | null>(null);
  const [isCallMuted, setIsCallMuted] = useState(false);
  const [activeCallTimeSeconds, setActiveCallTimeSeconds] = useState(0);
  
  // App active location parameter
  const [currentLocationName, setCurrentLocationName] = useState("MG Road, Bengaluru");

  // In-phone routing state managers
  const [phoneScreenState, setPhoneScreenState] = useState<"home" | "sell" | "chats" | "profile" | "detail">("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [favorites, setFavorites] = useState<Product[]>([]);

  // Push Notification Draw toggle
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);

  // checkout transaction states
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);
  const [checkoutFinalPrice, setCheckoutFinalPrice] = useState<number>(0);
  const [checkoutUPI, setCheckoutUPI] = useState("");
  const [checkoutAddress, setCheckoutAddress] = useState("Sector 62, Noida, UP");
  const [checkoutDeliveryOption, setCheckoutDeliveryOption] = useState<'delivery' | 'pickup'>("delivery");
  const [checkoutMethod, setCheckoutMethod] = useState<'card' | 'upi' | 'cash_on_delivery'>("upi");
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Load state upon mount
  useEffect(() => {
    const cachedProducts = localStorage.getItem("bazaar_products");
    const cachedUsers = localStorage.getItem("bazaar_users");
    const cachedChats = localStorage.getItem("bazaar_chats");
    const cachedReviews = localStorage.getItem("bazaar_reviews");
    const cachedNotifs = localStorage.getItem("bazaar_notifications");
    const cachedOrders = localStorage.getItem("bazaar_orders");
    const cachedReports = localStorage.getItem("bazaar_reports");
    const cachedFavs = localStorage.getItem("bazaar_favorites");
    const cachedTheme = localStorage.getItem("bazaar_dark_mode");
    const cachedCalls = localStorage.getItem("bazaar_calls");
    const cachedBlocked = localStorage.getItem("bazaar_blocked_users");

    if (cachedProducts) {
      setProducts(JSON.parse(cachedProducts));
    } else {
      setProducts(mockProducts);
      localStorage.setItem("bazaar_products", JSON.stringify(mockProducts));
    }

    if (cachedUsers) {
      setUsers(JSON.parse(cachedUsers));
    } else {
      setUsers(mockUsers);
      localStorage.setItem("bazaar_users", JSON.stringify(mockUsers));
    }

    if (cachedChats) {
      setChats(JSON.parse(cachedChats));
    } else {
      setChats(mockChats);
      localStorage.setItem("bazaar_chats", JSON.stringify(mockChats));
    }

    if (cachedReviews) {
      setReviews(JSON.parse(cachedReviews));
    } else {
      setReviews(mockReviews);
      localStorage.setItem("bazaar_reviews", JSON.stringify(mockReviews));
    }

    if (cachedNotifs) {
      setNotifications(JSON.parse(cachedNotifs));
    } else {
      setNotifications(mockNotifications);
      localStorage.setItem("bazaar_notifications", JSON.stringify(mockNotifications));
    }

    if (cachedOrders) {
      setOrders(JSON.parse(cachedOrders));
    } else {
      setOrders(mockOrders);
      localStorage.setItem("bazaar_orders", JSON.stringify(mockOrders));
    }

    if (cachedReports) {
      setReports(JSON.parse(cachedReports));
    } else {
      setReports([]);
      localStorage.setItem("bazaar_reports", JSON.stringify([]));
    }

    if (cachedFavs) {
      setFavorites(JSON.parse(cachedFavs));
    }

    if (cachedCalls) {
      setCallsList(JSON.parse(cachedCalls));
    } else {
      const initialMockCalls: CallRecord[] = [
        {
          id: "call_1",
          userId: "seller_alice",
          userName: "Alice Cooper",
          userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
          type: "incoming",
          status: "missed",
          timestamp: new Date(Date.now() - 3600000 * 3).toISOString()
        },
        {
          id: "call_2",
          userId: "seller_rajesh",
          userName: "Rajesh Sharma",
          userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
          type: "outgoing",
          status: "completed",
          timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
          duration: "2m 14s"
        }
      ];
      setCallsList(initialMockCalls);
      localStorage.setItem("bazaar_calls", JSON.stringify(initialMockCalls));
    }

    if (cachedBlocked) {
      setBlockedUserIds(JSON.parse(cachedBlocked));
    } else {
      setBlockedUserIds([]);
      localStorage.setItem("bazaar_blocked_users", JSON.stringify([]));
    }

    if (cachedTheme === "true") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // Sync state helpers
  const saveState = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  // Translation lookup key shortcut
  const t = (key: string) => {
    return translations[language][key] || key;
  };

  // Toggle color scheme dark/light
  const handleToggleTheme = () => {
    const nextTheme = !isDarkMode;
    setIsDarkMode(nextTheme);
    localStorage.setItem("bazaar_dark_mode", String(nextTheme));
    if (nextTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  // Add Product list management (Sellers uploads)
  const handlePublishProduct = (newProd: Omit<Product, "id" | "createdAt" | "views" | "favoritesCount">) => {
    const fullProduct: Product = {
      ...newProd,
      id: "prod_" + Date.now(),
      createdAt: new Date().toISOString(),
      views: 1,
      favoritesCount: 0
    };

    const updated = [fullProduct, ...products];
    setProducts(updated);
    saveState("bazaar_products", updated);

    // Push Notification notification centers system alert
    const newNotif: Notification = {
      id: "notif_" + Date.now(),
      title: "Listing published!",
      message: `Your package product ${fullProduct.title} is now visible nearby. Click to inspect dashboard.`,
      type: "system",
      timestamp: new Date().toISOString(),
      read: false,
      linkProductId: fullProduct.id
    };

    const updatedNotifs = [newNotif, ...notifications];
    setNotifications(updatedNotifs);
    saveState("bazaar_notifications", updatedNotifs);

    setPhoneScreenState("home");
  };

  // Toggle user Favorites / Wishlists (Favorites)
  const handleToggleFavorite = (product: Product) => {
    const exists = favorites.some(f => f.id === product.id);
    let nextFavorites: Product[] = [];
    if (exists) {
      nextFavorites = favorites.filter(f => f.id !== product.id);
    } else {
      nextFavorites = [...favorites, product];
    }
    setFavorites(nextFavorites);
    saveState("bazaar_favorites", nextFavorites);
  };

  // Verification Shield Trigger
  const handleToggleVerificationBadge = () => {
    const currentDevUser = users.find(u => u.id === "user_developer");
    if (!currentDevUser) return;
    
    const nextVerifiedState = !currentDevUser.isVerified;
    const updatedUsers = users.map(u => {
      if (u.id === "user_developer") {
        return { ...u, isVerified: nextVerifiedState };
      }
      return u;
    });

    setUsers(updatedUsers);
    saveState("bazaar_users", updatedUsers);

    // Fire log
    const verificationNotif: Notification = {
      id: "notif_" + Date.now(),
      title: nextVerifiedState ? "Identity Shield Activated!" : "Identity Shield Suspended",
      message: nextVerifiedState 
        ? "Your listing results now include Google Bazaar Verified badge display fields safely!" 
        : "Verification privileges suspended. Click user avatar settings to re-evaluate identity documents.",
      type: "system",
      timestamp: new Date().toISOString(),
      read: false
    };

    const updatedNotifs = [verificationNotif, ...notifications];
    setNotifications(updatedNotifs);
    saveState("bazaar_notifications", updatedNotifs);
  };

  // Start a Chat room thread
  const handleStartChatFromAd = (product: Product) => {
    // Check if chat space exists between dev buyer and seller
    const existing = chats.find(c => c.productId === product.id && c.buyerId === "user_developer");
    
    if (existing) {
      setPhoneScreenState("chats");
    } else {
      const newChat: Chat = {
        id: "chat_" + Date.now(),
        productId: product.id,
        buyerId: "user_developer",
        sellerId: product.sellerId,
        lastUpdated: new Date().toISOString(),
        messages: [
          {
            id: "msg_" + Date.now(),
            senderId: "user_developer",
            text: `Hi there! I am interested in negotiating your ${product.title}. Is it available to ship near ${currentLocationName}?`,
            timestamp: new Date().toISOString()
          }
        ]
      };

      const updatedChats = [newChat, ...chats];
      setChats(updatedChats);
      saveState("bazaar_chats", updatedChats);
      setPhoneScreenState("chats");
    }
  };

  // Send interactive chat messages (with custom offered prices)
  const handleSendChatMessage = (chatId: string, text: string, offerPrice?: number) => {
    const targetChat = chats.find(c => c.id === chatId);
    if (!targetChat) return;

    const newMsg: Message = {
      id: "msg_" + Date.now(),
      senderId: "user_developer",
      text,
      timestamp: new Date().toISOString(),
      offerPrice,
      offerStatus: offerPrice ? "pending" : undefined
    };

    const updatedChats = chats.map(c => {
      if (c.id === chatId) {
        return {
          ...c,
          lastUpdated: new Date().toISOString(),
          messages: [...c.messages, newMsg]
        };
      }
      return c;
    });

    setChats(updatedChats);
    saveState("bazaar_chats", updatedChats);
  };

  // Update offer action outcomes (Accept / Decline)
  const handleUpdateOfferStatus = (chatId: string, messageId: string, status: "accepted" | "declined") => {
    const updatedChats = chats.map(c => {
      if (c.id === chatId) {
        const updatedMsgs = c.messages.map(m => {
          if (m.id === messageId) {
            return { ...m, offerStatus: status };
          }
          return m;
        });
        return { ...c, messages: updatedMsgs };
      }
      return c;
    });

    setChats(updatedChats);
    saveState("bazaar_chats", updatedChats);

    // Push warning system log notify
    const offerMsg = chats.find(c => c.id === chatId)?.messages.find(m => m.id === messageId);
    if (offerMsg && offerMsg.offerPrice) {
      const targetProduct = products.find(p => p.id === chats.find(c => c.id === chatId)?.productId);
      
      const newNotif: Notification = {
        id: "notif_" + Date.now(),
        title: status === "accepted" ? "Negotiation Offer Approved!" : "Negotiation Offer Rejected",
        message: status === "accepted" 
          ? `Your price counter ₹${offerMsg.offerPrice.toLocaleString()} for ${targetProduct?.title} has been APPROVED. Complete payment escrow.`
          : `Your offer ₹${offerMsg.offerPrice.toLocaleString()} for ${targetProduct?.title} was declined by the publisher. Write back to counter sell.`,
        type: "offer",
        timestamp: new Date().toISOString(),
        read: false,
        linkProductId: targetProduct?.id
      };

      const updatedNotifs = [newNotif, ...notifications];
      setNotifications(updatedNotifs);
      saveState("bazaar_notifications", updatedNotifs);
    }
  };

  // Trigger Escrow checkout screen overlay
  const handleOpenCheckoutDetails = (product: Product, pricing: number) => {
    setCheckoutProduct(product);
    setCheckoutFinalPrice(pricing);
    setShowCheckoutModal(true);
  };

  // Complete Payment checkout transaction
  const handleProcessPayment = () => {
    if (!checkoutProduct) return;

    const newOrder: Order = {
      id: "ord_" + Date.now(),
      productId: checkoutProduct.id,
      buyerId: "user_developer",
      sellerId: checkoutProduct.sellerId,
      price: checkoutFinalPrice,
      status: "paid_escrow", // Monies locked in cloud escrow
      deliveryOption: checkoutDeliveryOption,
      address: checkoutDeliveryOption === "delivery" ? checkoutAddress : undefined,
      paymentMethod: checkoutMethod,
      createdAt: new Date().toISOString()
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    saveState("bazaar_orders", updatedOrders);

    // Update product status to indicate locked
    const updatedProducts = products.map(p => {
      if (p.id === checkoutProduct.id) {
        return { ...p, isFeatured: false }; // Clear featured if sold
      }
      return p;
    });
    setProducts(updatedProducts);
    saveState("bazaar_products", updatedProducts);

    setPaymentSuccess(true);
    setTimeout(() => {
      setPaymentSuccess(false);
      setShowCheckoutModal(false);
      setPhoneScreenState("profile"); // Route to purchases log
    }, 2500);

    // Create system notify
    const orderNotif: Notification = {
      id: "notif_" + Date.now(),
      title: "Escrow Monies Secured! 🛡️",
      message: `₹${checkoutFinalPrice.toLocaleString()} secure. Funds held until scanning pickup QR codes with seller.`,
      type: "order",
      timestamp: new Date().toISOString(),
      read: false
    };

    const updatedNotifs = [orderNotif, ...notifications];
    setNotifications(updatedNotifs);
    saveState("bazaar_notifications", updatedNotifs);
  };

  // Trigger fraud report submissions (Buyer-Seller moderation)
  const handleReportUser = (reportedUserId: string, reasonDetails: string) => {
    const newReport: Report = {
      id: "rep_" + Date.now(),
      reporterId: "user_developer",
      reportedUserId,
      reason: "Security Infraction Claim",
      details: reasonDetails,
      timestamp: new Date().toISOString(),
      status: "pending"
    };

    const updatedReports = [...reports, newReport];
    setReports(updatedReports);
    saveState("bazaar_reports", updatedReports);
  };

  // Administrative command: delete item listing
  const handleAdminDeleteProduct = (productId: string) => {
    const updated = products.filter(p => p.id !== productId);
    setProducts(updated);
    saveState("bazaar_products", updated);
  };

  // Administrative command: ban a fraudulent profile completely
  const handleAdminBanUser = (userId: string) => {
    // Delete that user from active roster list
    const updatedUsers = users.filter(u => u.id !== userId);
    setUsers(updatedUsers);
    saveState("bazaar_users", updatedUsers);

    // Delete all active products listed by this user!
    const updatedProducts = products.filter(p => p.sellerId !== userId);
    setProducts(updatedProducts);
    saveState("bazaar_products", updatedProducts);

    // Flag all reports from/to this user as resolved
    const updatedReports = reports.map(r => {
      if (r.reportedUserId === userId) {
        return { ...r, status: "resolved" as const };
      }
      return r;
    });
    setReports(updatedReports);
    saveState("bazaar_reports", updatedReports);
  };

  // Administrative command: mark report resolved
  const handleAdminResolveReport = (reportId: string) => {
    const updated = reports.map(r => {
      if (r.id === reportId) {
        return { ...r, status: "resolved" as const };
      }
      return r;
    });
    setReports(updated);
    saveState("bazaar_reports", updated);
  };

  // Call Session Control Handlers
  const handleStartVoiceCall = (peerId: string) => {
    const peerUser = users.find(u => u.id === peerId);
    if (!peerUser) return;

    setActiveCallState({ peerId, type: "dialing" });
    setIsCallMuted(false);
    setActiveCallTimeSeconds(0);

    // After 2.5 seconds, connect the call to simulate a live secure session
    setTimeout(() => {
      setActiveCallState(curr => {
        if (curr && curr.peerId === peerId && curr.type === "dialing") {
          return { ...curr, type: "connected" };
        }
        return curr;
      });

      // Send smart push notification in the background
      const connectNotif: Notification = {
        id: "notif_" + Date.now(),
        title: "Call Connected 📞",
        message: `Secured encrypted voice line established with ${peerUser.name}.`,
        type: "system",
        timestamp: new Date().toISOString(),
        read: false
      };
      setNotifications(prev => {
        const next = [connectNotif, ...prev];
        saveState("bazaar_notifications", next);
        return next;
      });

    }, 2500);
  };

  const handleEndVoiceCall = () => {
    if (!activeCallState) return;

    const peerId = activeCallState.peerId;
    const peerUser = users.find(u => u.id === peerId);
    
    if (peerUser) {
      const minutes = Math.floor(activeCallTimeSeconds / 60);
      const seconds = activeCallTimeSeconds % 60;
      const formattedDuration = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;

      const newRecord: CallRecord = {
        id: "call_" + Date.now(),
        userId: peerId,
        userName: peerUser.name,
        userAvatar: peerUser.avatar,
        type: "outgoing",
        status: activeCallState.type === "dialing" ? "missed" : "completed",
        timestamp: new Date().toISOString(),
        duration: activeCallState.type === "connected" ? formattedDuration : undefined
      };

      const updatedCalls = [newRecord, ...callsList];
      setCallsList(updatedCalls);
      saveState("bazaar_calls", updatedCalls);
    }

    setActiveCallState(null);
    setActiveCallTimeSeconds(0);
  };

  const handleBlockUserFromCallOrChat = (userId: string) => {
    if (!blockedUserIds.includes(userId)) {
      const nextBlocked = [...blockedUserIds, userId];
      setBlockedUserIds(nextBlocked);
      saveState("bazaar_blocked_users", nextBlocked);

      // Add push logger
      const blockNotif: Notification = {
        id: "notif_" + Date.now(),
        title: "User Flagged & Blocked 🔒",
        message: `Profile ID was restricted from pinging you or calling.`,
        type: "system",
        timestamp: new Date().toISOString(),
        read: false
      };
      setNotifications(prev => {
        const updated = [blockNotif, ...prev];
        saveState("bazaar_notifications", updated);
        return updated;
      });
    }

    // Hangup if calling
    if (activeCallState && activeCallState.peerId === userId) {
      setActiveCallState(null);
    }
  };

  const handleUnblockUser = (userId: string) => {
    const nextBlocked = blockedUserIds.filter(id => id !== userId);
    setBlockedUserIds(nextBlocked);
    saveState("bazaar_blocked_users", nextBlocked);
  };

  // Calling session tick timer
  useEffect(() => {
    let interval: any;
    if (activeCallState && activeCallState.type === "connected") {
      interval = setInterval(() => {
        setActiveCallTimeSeconds(prev => prev + 1);
      }, 1000);
    } else {
      setActiveCallTimeSeconds(0);
    }
    return () => clearInterval(interval);
  }, [activeCallState]);

  // Clear single notifications entry
  const handleMarkAsRead = (notifId: string) => {
    const updated = notifications.map(n => {
      if (n.id === notifId) {
        return { ...n, read: true };
      }
      return n;
    });
    setNotifications(updated);
    saveState("bazaar_notifications", updated);
  };

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-353`}>
      
      {/* ================= HEADER BRAND RIBBON ================= */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-3.5 flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0 sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 border border-slate-200 dark:border-slate-800 rounded-md">
            <Compass className="w-4 h-4 text-indigo-650" />
          </div>
          <div>
            <h1 className="text-sm font-black tracking-tight text-slate-900 dark:text-white uppercase">
              BAZAAR STUDIO
            </h1>
          </div>
        </div>

        {/* Global Toolbar selectors */}
        <div className="flex items-center gap-3">
          
          {/* Notification bell trigger */}
          <div className="relative">
            <button
              id="top-notif-bell-btn"
              onClick={() => setShowNotificationCenter(!showNotificationCenter)}
              className="p-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-855 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-355 cursor-pointer relative transition-all"
            >
              <Bell className="w-3.5 h-3.5" />
              {notifications.some(n => !n.read) && (
                <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-rose-500 rounded-full" />
              )}
            </button>

            {/* Simulated Push Notification Drawer overlay */}
            {showNotificationCenter && (
              <div 
                id="push-notif-center-panel"
                className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-md p-3.5 z-50 text-xs"
              >
                <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2.5 mb-2.5 select-none">
                  <span className="font-bold text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <Bell className="w-3.5 h-3.5 text-indigo-500" />
                    <span>In-App Push Center</span>
                  </span>
                  <button
                    onClick={() => {
                      const cleared = notifications.map(n => ({...n, read: true}));
                      setNotifications(cleared);
                      saveState("bazaar_notifications", cleared);
                    }}
                    className="text-[9px] font-bold text-indigo-600 hover:text-indigo-850 cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {notifications.length === 0 ? (
                    <p className="text-center py-6 text-[10.5px] text-slate-400">Push logs are empty.</p>
                  ) : (
                    notifications.map((not) => (
                      <div
                        key={not.id}
                        onClick={() => handleMarkAsRead(not.id)}
                        className={`p-2.5 rounded-md border transition-all cursor-pointer text-left ${
                          not.read 
                            ? "bg-slate-50/50 border-slate-100 dark:bg-slate-950/20 dark:border-slate-900" 
                            : "bg-indigo-50/40 border-indigo-150 dark:bg-indigo-950/25 dark:border-indigo-900/60"
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <strong className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 block truncate max-w-[80%] pr-1">{not.title}</strong>
                          {!not.read && <span className="w-1.5 h-1.5 bg-indigo-650 rounded-full shrink-0 mt-1" />}
                        </div>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-normal">{not.message}</p>
                        <span className="text-[8px] font-mono text-slate-400 block text-right mt-1.5">{new Date(not.timestamp).toLocaleTimeString()}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Multilingual Selector Toggle */}
          <button
            id="top-language-toggle"
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 dark:border-slate-805 rounded-md bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-350 hover:bg-slate-100 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap"
          >
            <Languages className="w-3.5 h-3.5 text-indigo-500" />
            <span>{language === "en" ? "हिन्दी (HI)" : "English (EN)"}</span>
          </button>

          {/* Light / Dark Mode Toggle */}
          <button
            id="top-darkmode-toggle"
            onClick={handleToggleTheme}
            className="p-2 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-350 hover:bg-slate-100 transition-all cursor-pointer"
          >
            {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-indigo-500" />}
          </button>
        </div>
      </header>

      {/* ================= ENVIRONMENTS SUB-NAVIGATION RAIL ================= */}
      <nav className="bg-slate-50 dark:bg-slate-900/40 p-2.5 px-6 border-b border-slate-200 dark:border-slate-800 flex gap-3 overflow-x-auto shrink-0 select-none">
        
        <button
          id="env-tab-phone"
          onClick={() => setEnvironmentMode("phone")}
          className={`flex items-center gap-2 py-1.5 px-4 rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap border ${
            environmentMode === "phone" 
              ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white shadow-xs" 
              : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
          }`}
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Mobile Marketplace</span>
        </button>

        <button
          id="env-tab-admin"
          onClick={() => setEnvironmentMode("admin")}
          className={`flex items-center gap-2 py-1.5 px-4 rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap border ${
            environmentMode === "admin" 
              ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white shadow-xs" 
              : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Admin Dashboard</span>
          {reports.filter(r => r.status === 'pending').length > 0 && (
            <span className="py-0.5 px-1.5 bg-red-650 text-white text-[8px] font-black rounded">
              {reports.filter(r => r.status === 'pending').length} Actions
            </span>
          )}
        </button>

        <button
          id="env-tab-docs"
          onClick={() => setEnvironmentMode("docs")}
          className={`flex items-center gap-2 py-1.5 px-4 rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap border ${
            environmentMode === "docs" 
              ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white shadow-xs" 
              : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
          }`}
        >
          <Code className="w-3.5 h-3.5" />
          <span>Database Blueprints</span>
        </button>
      </nav>

      {/* ================= WORKSPACE CANVAS CANVAS ================= */}
      <main className="flex-1 overflow-hidden p-4 sm:p-6 flex flex-col">
        
        {/* --- ENVIRONMENT_VIEWPORT_1: PHONE SHELL --- */}
        {environmentMode === "phone" && (
          <div className="flex-1 flex flex-col xl:flex-row items-center justify-center gap-8 overflow-hidden py-2" id="phone-container-wrapper">
            
            {/* Interactive explanation billboard */}
            <div className="hidden xl:flex flex-col max-w-sm shrink-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-lg space-y-4">
              <h3 className="text-sm font-bold font-display text-indigo-700 dark:text-indigo-400 uppercase tracking-wide">
                Bazaar Pro Simulated Env
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-sans">
                The mock device layout has been streamlined for minimalist display and performance.
              </p>
              
              <ul className="space-y-3 text-xs text-slate-500 dark:text-slate-450">
                <li className="flex gap-2 items-start leading-snug">
                  <span className="p-0.5 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 font-bold rounded px-1 text-[8.5px]">ONLINE</span>
                  <span><b>Alice & Rajesh:</b> Try sending a custom bargain price in the inbox chat to interact with our automated escrow negotiators.</span>
                </li>
                <li className="flex gap-2 items-start leading-snug">
                  <span className="p-0.5 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 font-bold rounded px-1 text-[8.5px]">LOCK</span>
                  <span><b>Escrow billing:</b> Simulates standard payment checkout operations securely.</span>
                </li>
                <li className="flex gap-2 items-start leading-snug">
                  <span className="p-0.5 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 font-bold rounded px-1 text-[8.5px]">RAD</span>
                  <span><b>Advanced Filters:</b> Set localized location radius constraints immediately.</span>
                </li>
              </ul>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400">
                Logged in as: <b>{t("myProfile")}</b>
              </div>
            </div>

            {/* --- PREMIUM MOBILE PHONE SHELL CRADLE --- */}
            <div className="relative w-80 h-[580px] bg-slate-950 rounded-[28px] border-[5px] border-slate-905 dark:border-slate-850 shadow-md flex flex-col overflow-hidden shrink-0 align-middle self-center">
              
              {/* Phone Status bar: notch camera placeholder */}
              <div className="h-6 bg-white dark:bg-slate-900 flex items-center justify-between px-6 text-[9px] font-bold shrink-0 text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800/10 relative z-20 select-none">
                <span>09:41 AM</span>
                <div className="absolute top-1 left-12 right-12 mx-auto w-16 h-2.5 bg-slate-950 rounded-b-lg" />
                <div className="flex items-center gap-1.5">
                  <span className="text-[8.5px]">5G</span>
                  <div className="w-3.5 h-2 rounded bg-indigo-650" />
                </div>
              </div>

              {/* ACTIVE MOBILE ROUTER SCREEN CONTAINER */}
              <div className="flex-1 overflow-hidden relative bg-white dark:bg-slate-950">
                
                {phoneScreenState === "home" && (
                  <MarketplaceHome
                    products={products}
                    currentLocationName={currentLocationName}
                    onChangeLocation={(loc) => setCurrentLocationName(loc)}
                    favorites={favorites}
                    onToggleFavorite={handleToggleFavorite}
                    onSelectProduct={(p) => {
                      setSelectedProduct(p);
                      setPhoneScreenState("detail");
                    }}
                    t={t}
                  />
                )}

                {phoneScreenState === "sell" && (
                  <ListProductForm
                    onAddProduct={handlePublishProduct}
                    t={t}
                  />
                )}

                {phoneScreenState === "chats" && (
                  <ChatScreen
                    chats={chats}
                    allProducts={products}
                    allUsers={users}
                    currentUser={users.find(u => u.id === "user_developer")!}
                    onSendMessage={handleSendChatMessage}
                    onUpdateOfferStatus={handleUpdateOfferStatus}
                    onTriggerCheckout={handleOpenCheckoutDetails}
                    onReportUser={handleReportUser}
                    blockedUserIds={blockedUserIds}
                    onBlockUser={handleBlockUserFromCallOrChat}
                    onUnblockUser={handleUnblockUser}
                    onStartVoiceCall={handleStartVoiceCall}
                    t={t}
                  />
                )}

                {phoneScreenState === "profile" && (
                  <UserProfile
                    user={users.find(u => u.id === "user_developer")!}
                    userListings={products.filter(p => p.sellerId === "user_developer")}
                    favorites={favorites}
                    orders={orders}
                    callsList={callsList}
                    blockedUserIds={blockedUserIds}
                    onUnblockUser={handleUnblockUser}
                    onToggleVerification={handleToggleVerificationBadge}
                    onSelectProduct={(p) => {
                      setSelectedProduct(p);
                      setPhoneScreenState("detail");
                    }}
                    onNavigateToHelp={() => setPhoneScreenState("help" as any)}
                    t={t}
                  />
                )}

                {phoneScreenState === "help" && (
                  <HelpCenterScreen
                    onBack={() => setPhoneScreenState("profile")}
                    allUsers={users}
                    onReportUser={handleReportUser}
                    t={t}
                  />
                )}

                {phoneScreenState === "detail" && selectedProduct && (
                  <ProductDetails
                    product={selectedProduct}
                    seller={users.find(u => u.id === selectedProduct.sellerId) || users[0]}
                    reviews={reviews.filter(r => r.productId === selectedProduct.id)}
                    isFavorited={favorites.some(f => f.id === selectedProduct.id)}
                    onToggleFavorite={() => handleToggleFavorite(selectedProduct)}
                    onBack={() => setPhoneScreenState("home")}
                    onStartChat={handleStartChatFromAd}
                    onBuyNow={handleOpenCheckoutDetails}
                    onStartVoiceCall={handleStartVoiceCall}
                    t={t}
                  />
                )}

                {/* Secure Calling Session Overlay Modal */}
                {activeCallState && (
                  <div className="absolute inset-0 bg-slate-950 text-white z-50 p-6 flex flex-col justify-between items-center text-center select-none" id="phone-call-session-modal">
                    {/* Top Security Banner */}
                    <div className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-full bg-slate-900 border border-slate-800 text-[10px] text-emerald-400 font-bold tracking-wider shrink-0 uppercase mt-2">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>End-To-End Hidden SIM Route</span>
                    </div>

                    {/* Middle Pulsing Avatar info */}
                    <div className="my-auto space-y-4 flex flex-col items-center">
                      <div className="relative">
                        {/* Audio Pulse Ring Waves */}
                        <div className="absolute inset-0 rounded-full bg-indigo-505/20 blur-md animate-ping" />
                        <img
                          src={users.find(u => u.id === activeCallState.peerId)?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&h=120&q=80"}
                          alt="Caller Avatar"
                          className="w-20 h-20 rounded-full object-cover border-4 border-indigo-550 relative z-10 shadow-xl"
                        />
                      </div>

                      <div>
                        <h4 className="text-sm font-black tracking-wide text-slate-100 font-display">
                          {users.find(u => u.id === activeCallState.peerId)?.name || "Bazaar Member"}
                        </h4>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono mt-1">
                          Proxy routing through Noida node
                        </p>
                      </div>

                      {/* Connection status ticker */}
                      <div className="py-1 px-3.5 bg-slate-900/50 rounded-full border border-slate-800 inline-block">
                        {activeCallState.type === "dialing" ? (
                          <span className="text-xs text-amber-400 font-semibold animate-pulse block">
                            Dialing... connecting escrow line
                          </span>
                        ) : (
                          <div className="flex items-center gap-1.5 justify-center text-xs text-indigo-400 font-bold">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span>
                              Connected: {Math.floor(activeCallTimeSeconds / 60)}:{(activeCallTimeSeconds % 60).toString().padStart(2, "0")}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottom Console Buttons */}
                    <div className="w-full space-y-4 shrink-0 pb-4">
                      {isCallMuted && (
                        <div className="text-[10px] bg-amber-500/20 text-amber-300 font-bold uppercase rounded p-1 mx-6 tracking-widest">
                          Microphone Muted
                        </div>
                      )}

                      <div className="flex justify-center items-center gap-6">
                        {/* Mute button */}
                        <button
                          type="button"
                          id="btn-call-mute-toggle"
                          onClick={() => setIsCallMuted(!isCallMuted)}
                          className={`p-3 rounded-full border cursor-pointer transition-all ${
                            isCallMuted 
                              ? "bg-amber-500 border-amber-600 text-white" 
                              : "bg-slate-900 hover:bg-slate-850 border-slate-850 text-slate-300"
                          }`}
                        >
                          {isCallMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                        </button>

                        {/* End Call Button */}
                        <button
                          type="button"
                          id="btn-call-hangup"
                          onClick={() => handleEndVoiceCall()}
                          className="p-4 bg-rose-600 hover:bg-rose-700 text-white rounded-full cursor-pointer shadow-lg active:scale-95 transition-all"
                        >
                          <PhoneOff className="w-5 h-5" />
                        </button>

                        {/* Report & Block Abusive Seller button */}
                        <button
                          type="button"
                          id="btn-call-block-caller"
                          onClick={() => {
                            handleBlockUserFromCallOrChat(activeCallState.peerId);
                            handleEndVoiceCall();
                          }}
                          className="p-3 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-rose-400 rounded-full cursor-pointer transition-all"
                          title="Block & Hangup"
                        >
                          <Lock className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-[9px] text-slate-500 leading-snug font-sans">
                        Your phone number remains hidden. Encrypted via standard voice shield.
                      </p>
                    </div>
                  </div>
                )}

              </div>

              {/* NAVIGATION BAR: NATIVE MOBILE ACTIONS FOOTER BAR */}
              <div className="h-12 bg-white dark:bg-slate-900 border-t border-slate-205 dark:border-slate-850 shrink-0 flex justify-around items-center text-[10px] select-none z-20">
                
                <button
                  id="tab-footer-home"
                  onClick={() => setPhoneScreenState("home")}
                  className={`flex flex-col items-center gap-0.5 py-1 text-slate-450 hover:text-indigo-600 cursor-pointer ${
                    phoneScreenState === "home" ? "text-indigo-600 dark:text-indigo-400 font-extrabold scale-105" : ""
                  }`}
                >
                  <Home className="w-4 h-4" />
                  <span>Feed</span>
                </button>

                <button
                  id="tab-footer-chats"
                  onClick={() => setPhoneScreenState("chats")}
                  className={`flex flex-col items-center gap-0.5 py-1 text-slate-450 hover:text-indigo-600 cursor-pointer relative ${
                    phoneScreenState === "chats" ? "text-indigo-600 dark:text-indigo-400 font-extrabold scale-105" : ""
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chats</span>
                  {chats.some(c => c.messages.length > 0) && (
                    <span className="absolute top-1 right-2 w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                  )}
                </button>

                <button
                  id="tab-footer-sell"
                  onClick={() => setPhoneScreenState("sell")}
                  className={`flex flex-col items-center gap-0.5 py-1 text-slate-450 hover:text-indigo-600 cursor-pointer ${
                    phoneScreenState === "sell" ? "text-indigo-600 dark:text-indigo-400 font-extrabold scale-105" : ""
                  }`}
                >
                  <PlusCircle className="w-4 h-4 text-emerald-500" />
                  <span>Sell</span>
                </button>

                <button
                  id="tab-footer-profile"
                  onClick={() => setPhoneScreenState("profile")}
                  className={`flex flex-col items-center gap-0.5 py-1 text-slate-450 hover:text-indigo-600 cursor-pointer ${
                    phoneScreenState === "profile" ? "text-indigo-600 dark:text-indigo-400 font-extrabold scale-105" : ""
                  }`}
                >
                  <UserIcon className="w-4 h-4" />
                  <span>{language === "en" ? "Profile" : "प्रोफाइल"}</span>
                </button>

              </div>

            </div>

          </div>
        )}

        {/* --- ENVIRONMENT_VIEWPORT_2: FULL WIDTH ADMIN PANEL_ --- */}
        {environmentMode === "admin" && (
          <div className="flex-1 overflow-hidden h-full">
            <AdminPanel
              products={products}
              users={users}
              reports={reports}
              onDeleteProduct={handleAdminDeleteProduct}
              onBanUser={handleAdminBanUser}
              onResolveReport={handleAdminResolveReport}
              t={t}
            />
          </div>
        )}

        {/* --- ENVIRONMENT_VIEWPORT_3: DEVELOPER BLUEPRINTS --- */}
        {environmentMode === "docs" && (
          <div className="flex-1 overflow-hidden h-full">
            <DevDocs />
          </div>
        )}

      </main>

      {/* ========================================================= */}
      {/* ================= SECURE CHECKOUT MODAL ================= */}
      {/* ========================================================= */}
      {showCheckoutModal && checkoutProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-5 shadow-2xl overflow-y-auto max-h-[90vh] animate-in zoom-in-95 duration-200 select-none">
            
            {/* Header */}
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-850 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Lock className="w-4.5 h-4.5 text-indigo-600 animate-pulse" />
                <span className="text-xs font-black uppercase tracking-wider text-slate-808 dark:text-white font-display">
                  Secure Escrow Checkout
                </span>
              </div>
              <button
                id="btn-close-checkout"
                onClick={() => setShowCheckoutModal(false)}
                className="p-1 rounded-full bg-slate-100 dark:bg-slate-855 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {paymentSuccess ? (
              <div className="py-8 text-center flex flex-col items-center justify-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 animate-pulse-ring rounded-full" />
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white font-display">Monies Transferred Safely!</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-xs leading-normal">
                    ₹{checkoutFinalPrice.toLocaleString()} locked. Funds will remain secure in Bazaar's digital escrow until delivery confirmation.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-xs font-sans">
                
                {/* Product spec summary */}
                <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-100 dark:border-slate-850">
                  <img src={checkoutProduct.images[0]} className="w-12 h-12 object-cover rounded-md shrink-0" />
                  <div className="min-w-0 flex-1">
                    <strong className="text-xs text-slate-800 dark:text-slate-200 truncate block leading-tight">{checkoutProduct.title}</strong>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[10px] text-slate-400">Condition: {checkoutProduct.condition}</span>
                      <span className="text-xs font-black text-indigo-600 dark:text-indigo-400">₹{checkoutFinalPrice.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                </div>

                {/* Logistics pickup choice */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold text-slate-705">Logistics Mode:</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      id="opt-ship-delivery"
                      type="button"
                      onClick={() => setCheckoutDeliveryOption("delivery")}
                      className={`p-2 rounded-xl border text-[10.5px] font-bold text-center cursor-pointer transition-all ${
                        checkoutDeliveryOption === "delivery" 
                          ? "bg-indigo-600 text-white border-indigo-600" 
                          : "bg-white dark:bg-slate-950 border-slate-200"
                      }`}
                    >
                      Postal Courier Delivery
                    </button>
                    <button
                      id="opt-ship-pickup"
                      type="button"
                      onClick={() => setCheckoutDeliveryOption("pickup")}
                      className={`p-2 rounded-xl border text-[10.5px] font-bold text-center cursor-pointer transition-all ${
                        checkoutDeliveryOption === "pickup" 
                          ? "bg-indigo-600 text-white border-indigo-600" 
                          : "bg-white dark:bg-slate-950 border-slate-200"
                      }`}
                    >
                      In-Person Ground Pickup
                    </button>
                  </div>
                </div>

                {checkoutDeliveryOption === "delivery" && (
                  <div>
                    <label className="block text-[10.5px] font-bold text-slate-700 dark:text-slate-350" htmlFor="checkout-address-input">Shipping Address Details:</label>
                    <input
                      id="checkout-address-input"
                      type="text"
                      value={checkoutAddress}
                      onChange={(e) => setCheckoutAddress(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 rounded-xl border border-slate-205 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs"
                      required
                    />
                  </div>
                )}

                {/* Payment choices */}
                <div className="space-y-1.5">
                  <label className="block text-[10.5px] font-bold text-slate-700 dark:text-slate-350">Choose Escrow Gateway Method:</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "upi" as const, label: "UPI BHIM", icon: CircleDollarSign },
                      { id: "card" as const, label: "Credit Card", icon: CreditCard },
                      { id: "cash_on_delivery" as const, label: "COD (Cash)", icon: Building }
                    ].map((m) => {
                      const isSel = checkoutMethod === m.id;
                      const Icon = m.icon;
                      return (
                        <button
                          key={m.id}
                          id={`pay-method-opt-${m.id}`}
                          type="button"
                          onClick={() => setCheckoutMethod(m.id)}
                          className={`p-2.5 rounded-xl border text-[10px] font-bold text-center flex flex-col items-center gap-1 cursor-pointer transition-all ${
                            isSel 
                              ? "bg-indigo-600 text-white border-indigo-600" 
                              : "bg-white dark:bg-slate-950 border-slate-200"
                          }`}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{m.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* UPI details */}
                {checkoutMethod === "upi" && (
                  <div>
                    <label className="block text-[10px] font-bold text-slate-550" htmlFor="upi-vpa-input">Enter UPI VPA address ID:</label>
                    <input
                      id="upi-vpa-input"
                      type="text"
                      placeholder="e.g. dev@axisbank"
                      value={checkoutUPI}
                      onChange={(e) => setCheckoutUPI(e.target.value)}
                      className="mt-1 block w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-5.0 dark:bg-slate-950 text-xs"
                      required
                    />
                  </div>
                )}

                <div className="pt-2 border-t border-slate-100 dark:border-slate-850 space-y-2">
                  <div className="flex justify-between font-extrabold text-xs text-slate-800 dark:text-slate-200 uppercase">
                    <span>Grand Total Charged:</span>
                    <span className="text-sm text-indigo-600 dark:text-indigo-400">₹{checkoutFinalPrice.toLocaleString("en-IN")}</span>
                  </div>

                  <p className="text-[9.5px] text-slate-400 leading-normal">
                    * By pressing checkout, you agree to Bazaar's billing regulations. Monies are locked securely in cloud contracts, completely avoiding immediate seller deposits.
                  </p>
                </div>

                <button
                  id="btn-process-checkout-payment"
                  onClick={handleProcessPayment}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg cursor-pointer transition-all"
                >
                  Authorize Securing Monies
                </button>

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

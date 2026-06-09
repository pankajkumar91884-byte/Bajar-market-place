/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, User, Category, Condition, Chat, Review, Notification, Order } from "./types";

export const mockUsers: User[] = [
  {
    id: "user_alice",
    name: "Alice Sharma",
    email: "alice.sharma@bazaar.com",
    phone: "+91 98765 43210",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    location: "Connaught Place, New Delhi",
    isVerified: true,
    memberSince: "Jan 2024",
    rating: 4.8,
    reviewsCount: 24
  },
  {
    id: "user_bob",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@bazaar.com",
    phone: "+91 87654 32109",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    location: "Andheri West, Mumbai",
    isVerified: true,
    memberSince: "Mar 2023",
    rating: 4.5,
    reviewsCount: 15
  },
  {
    id: "user_charlie",
    name: "Amit Patel",
    email: "amit.patel@bazaar.com",
    phone: "+91 76543 21098",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    location: "MG Road, Bengaluru",
    isVerified: false,
    memberSince: "Oct 2024",
    rating: 4.2,
    reviewsCount: 7
  },
  {
    id: "user_developer",
    name: "Pankaj Kumar (You)",
    email: "pankajkumar91884@gmail.com",
    phone: "+91 99999 88888",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    location: "Sector 62, Noida, UP",
    isVerified: true,
    memberSince: "June 2026",
    rating: 5.0,
    reviewsCount: 1
  }
];

export const mockProducts: Product[] = [
  {
    id: "prod_1",
    title: "iPhone 14 Pro Max - 256GB - Deep Purple",
    description: "Selling my iPhone 14 Pro Max in pristine deep purple color. 256GB storage. 92% Battery health. Comes with original box, unused charging cable, and a premium leather case free. No scratches or dents. Fully functional and under warranty until end of this month.",
    price: 68500,
    category: Category.ELECTRONICS,
    condition: Condition.USED_LIKE_NEW,
    location: "Connaught Place, New Delhi",
    latitude: 28.6304,
    longitude: 77.2177,
    sellerId: "user_alice",
    images: [
      "https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80"
    ],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-holding-a-modern-smartphone-with-a-white-screen-40175-large.mp4",
    contactNumber: "+91 98765 43210",
    createdAt: "2026-06-05T12:00:00Z",
    isFeatured: true,
    isSponsored: true,
    views: 452,
    favoritesCount: 38
  },
  {
    id: "prod_2",
    title: "Royal Enfield Classic 350 - Stealth Black",
    description: "Royal Enfield Classic 350 Dual Channel ABS Stealth Black model. 2022 manufactured, single owner, extremely well maintained. Only 12,000 kms driven. Brand new tubeless tires. VIP registration number. Complete service records from authorized service center. Insurance valid until 2027.",
    price: 185000,
    category: Category.VEHICLES,
    condition: Condition.USED_GOOD,
    location: "Andheri West, Mumbai",
    latitude: 19.1197,
    longitude: 72.8468,
    sellerId: "user_bob",
    images: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop&q=80"
    ],
    contactNumber: "+91 87654 32109",
    createdAt: "2026-06-08T09:30:00Z",
    isFeatured: true,
    isSponsored: false,
    views: 890,
    favoritesCount: 112
  },
  {
    id: "prod_3",
    title: "Modern L-Shape Sofa Set (Light Gray)",
    description: "Selling a spacious 5-seater L-shape sectional sofa. Designed with high-density foam and premium light gray fabric. Comes with 4 matching throw pillows. Bought 1 year ago from Urban Ladder for INR 45,000. Selling due to relocation. Minor wash-removable spot on the left corner, otherwise perfect structure.",
    price: 19999,
    category: Category.FURNITURE,
    condition: Condition.USED_GOOD,
    location: "Connaught Place, New Delhi",
    latitude: 28.6250,
    longitude: 77.2150,
    sellerId: "user_alice",
    images: [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop&q=80"
    ],
    contactNumber: "+91 98765 43210",
    createdAt: "2026-06-07T14:15:00Z",
    isFeatured: false,
    isSponsored: false,
    views: 120,
    favoritesCount: 18
  },
  {
    id: "prod_4",
    title: "Zara Denim Jacket - Size M",
    description: "Brand new Zara oversized denim jacket. Never washed, only tried once. Size Medium. Rich blue washed color with premium silver button badges. Selling because it is too large for my style. Heavyweight quality cotton denim.",
    price: 1800,
    category: Category.CLOTHES,
    condition: Condition.NEW,
    location: "MG Road, Bengaluru",
    latitude: 12.9716,
    longitude: 77.5946,
    sellerId: "user_charlie",
    images: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600&auto=format&fit=crop&q=80"
    ],
    contactNumber: "+91 76543 21098",
    createdAt: "2026-06-09T01:10:00Z",
    isFeatured: false,
    isSponsored: true,
    views: 75,
    favoritesCount: 5
  },
  {
    id: "prod_5",
    title: "Sony Alpha 7 III Mirrorless Camera",
    description: "Sony A7III professional full-frame camera body only. Bought in 2023. Shutter count is exceptionally low, only 14,300 clicks. Pristine condition with absolute zero dust on the sensor. Includes original battery, strap, charger block, and a high-speed 128GB SD Card. Selling because upgrading to A7R V.",
    price: 95000,
    category: Category.ELECTRONICS,
    condition: Condition.USED_LIKE_NEW,
    location: "Andheri West, Mumbai",
    latitude: 19.1250,
    longitude: 72.8400,
    sellerId: "user_bob",
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&auto=format&fit=crop&q=80"
    ],
    contactNumber: "+91 87654 32109",
    createdAt: "2026-06-06T18:20:00Z",
    isFeatured: true,
    isSponsored: false,
    views: 310,
    favoritesCount: 29
  },
  {
    id: "prod_6",
    title: "Premium 2 BHK Apartment for Rent",
    description: "Spacious semi-furnished 2 BHK apartment available for lease in an elite housing complex. 1200 Sq Ft. East facing, 14th floor with scenic green city skyline overlook. Fully modular kitchen, chimney, 2 geysers, air conditioners in both bedrooms. Gated community with 24/7 security, power backup, gym, and swimming pool. Family preferred.",
    price: 32000,
    category: Category.PROPERTY,
    condition: Condition.NEW,
    location: "Sector 62, Noida, UP",
    latitude: 28.6139,
    longitude: 77.3588,
    sellerId: "user_developer",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&auto=format&fit=crop&q=80"
    ],
    contactNumber: "+91 99999 88888",
    createdAt: "2026-06-09T03:00:00Z",
    isFeatured: true,
    isSponsored: true,
    views: 14,
    favoritesCount: 2
  },
  {
    id: "prod_7",
    title: "Complete JS & TS Engineering Handbook Set",
    description: "Selling a bundle of 4 classic programming handbooks including 'Eloquent JavaScript', 'You Don't Know JS' series, and Practical TypeScript guides. Extremely clean condition. No highlight markings, no folded margins. Perfect core study package for aspiring web developers and cloud architects.",
    price: 1200,
    category: Category.BOOKS,
    condition: Condition.USED_LIKE_NEW,
    location: "Sector 62, Noida, UP",
    latitude: 28.6239,
    longitude: 77.3688,
    sellerId: "user_developer",
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&auto=format&fit=crop&q=80"
    ],
    contactNumber: "+91 99999 88888",
    createdAt: "2026-06-09T02:00:00Z",
    isFeatured: false,
    isSponsored: false,
    views: 40,
    favoritesCount: 9
  }
];

export const mockChats: Chat[] = [
  {
    id: "chat_1",
    productId: "prod_1",
    buyerId: "user_bob", // bob is talking to alice about the iphone
    sellerId: "user_alice",
    lastUpdated: "2026-06-08T15:20:00Z",
    messages: [
      {
        id: "msg_1_1",
        senderId: "user_bob",
        text: "Hi Alice, is the iPhone 14 Pro Max still available?",
        timestamp: "2026-06-08T15:00:00Z"
      },
      {
        id: "msg_1_2",
        senderId: "user_alice",
        text: "Hi Rajesh! Yes, it is still available. Have a couple of buyers interested but no advanced booking made yet.",
        timestamp: "2026-06-08T15:02:00Z"
      },
      {
        id: "msg_1_3",
        senderId: "user_bob",
        text: "Awesome. The price INR 68,500 is a bit high for me. Can you do 62,000?",
        timestamp: "2026-06-08T15:05:00Z",
        offerPrice: 62000,
        offerStatus: "pending"
      },
      {
        id: "msg_1_4",
        senderId: "user_alice",
        text: "Let me counter with 65,000. Under that I will lose matching trade-in valuation! I can deliver it to Connaught Place metro or prepare safe escrow billing.",
        timestamp: "2026-06-08T15:10:00Z"
      },
      {
        id: "msg_1_5",
        senderId: "user_bob",
        text: "I think 65,000 is fair for this pristine state! Placing the official counter on the system. Can you accept?",
        timestamp: "2026-06-08T15:15:00Z",
        offerPrice: 65000,
        offerStatus: "pending"
      }
    ]
  },
  {
    id: "chat_2",
    productId: "prod_3",
    buyerId: "user_charlie", // Charlie talking to Alice about the L shape sofa
    sellerId: "user_alice",
    lastUpdated: "2026-06-09T03:00:00Z",
    messages: [
      {
        id: "msg_2_1",
        senderId: "user_charlie",
        text: "Hello! Interested in the L-shape sofa. Is the price INR 19,999 negotiable?",
        timestamp: "2026-06-09T01:30:00Z"
      },
      {
        id: "msg_2_2",
        senderId: "user_alice",
        text: "Hi Amit! Yes, a little bit of negotiation is possible if you can manage self-pickup from Connaught Place by this weekend.",
        timestamp: "2026-06-09T01:45:00Z"
      },
      {
        id: "msg_2_3",
        senderId: "user_charlie",
        text: "How about 17,500? I will hire a private pickup truck and load it myself.",
        timestamp: "2026-06-09T02:00:00Z",
        offerPrice: 17500,
        offerStatus: "pending"
      }
    ]
  }
];

export const mockReviews: Review[] = [
  {
    id: "rev_1",
    productId: "prod_1",
    reviewerId: "user_bob",
    reviewerName: "Rajesh Kumar",
    reviewerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    comment: "Excellent deal! Alice is a very polite and honest seller. The item condition matched description perfectly.",
    date: "2026-06-06T14:00:00Z"
  },
  {
    id: "rev_2",
    productId: "prod_3",
    reviewerId: "user_charlie",
    reviewerName: "Amit Patel",
    reviewerAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    rating: 4,
    comment: "Good furniture as promised, negotiation was swift. Smooth pickup experience.",
    date: "2026-06-08T10:15:00Z"
  }
];

export const mockNotifications: Notification[] = [
  {
    id: "notif_1",
    title: "New Negotiation Offer Status",
    message: "Rajesh counter-offered INR 65,000 for your iPhone 14 Pro Max. Go to chat to accept or decline.",
    type: "offer",
    timestamp: "2026-06-08T15:15:00Z",
    read: false,
    linkProductId: "prod_1"
  },
  {
    id: "notif_2",
    title: "Verification Successful",
    message: "Congratulations! Your account has been verified. You now have a verified seller shield displayed next to your listings.",
    type: "system",
    timestamp: "2026-06-09T00:05:00Z",
    read: true
  },
  {
    id: "notif_3",
    title: "Premium Listing Sponsored Status",
    message: "Your premium 2 BHK listing is now live with high search visibility promotion.",
    type: "system",
    timestamp: "2026-06-09T03:00:00Z",
    read: false,
    linkProductId: "prod_6"
  }
];

export const mockOrders: Order[] = [
  {
    id: "ord_1",
    productId: "prod_3",
    buyerId: "user_charlie",
    sellerId: "user_alice",
    price: 19999,
    status: "completed",
    deliveryOption: "pickup",
    paymentMethod: "upi",
    createdAt: "2026-06-07T14:40:00Z"
  }
];

// Content for Android files, Schemas, API and Security so it can be dynamically browsed!
export const docsDbDesign = `### Database Schema Design (Google Cloud Firestore / PostgreSQL)

Our mobile marketplace utilizes a **Hybrid Database Architecture**: 
* **Firestore** for real-time document-store messaging, real-time push events, and modular product documents.
* **PostgreSQL (Cloud SQL)** for relational orders, buyer ledger accounts, and transaction histories.

---

#### 1. Products Document Collection (\`/products\`)
\`\`\`typescript
interface Product {
  id: string; // Document ID (UUID)
  title: string; // full text searchable
  description: string;
  price: number;
  currency: "INR" | "USD";
  category: "Electronics" | "Vehicles" | "Furniture" | "Clothes" | "Property" | "Books" | "Others";
  condition: "New" | "Used - Like New" | "Used - Good" | "Used - Fair";
  location: {
    address: string;
    geohash: string; // for localized fast boundingbox indexing
    latitude: number;
    longitude: number;
  };
  sellerId: string; // Foreign Key reference -> /users
  images: Array<{
    url: string;
    isDefault: boolean;
    storagePath: string; // cloud bucket path
  }>;
  videoUrl?: string;
  contactNumber: string;
  isFeatured: boolean;
  isSponsored: boolean;
  engagement: {
    views: number;
    favoritesCount: number;
  };
  createdAt: timestamp;
  status: "available" | "reserved" | "sold" | "deleted";
}
\`\`\`

#### 2. Users Collection (\`/users\`)
\`\`\`typescript
interface User {
  id: string; // Auth UID
  name: string;
  email: string;
  phone: string;
  avatarUrl: string;
  locationDefault: string;
  isIdentityVerified: boolean;
  verificationBadgeCount: number;
  reputation: {
    rating: number; // calculated average
    reviewsCount: number;
  };
  pushToken?: string; // expo or FCM token
  blockedUsers: string[]; // list of blocked userUids
  memberSince: timestamp;
}
\`\`\`

#### 3. Realtime Chats Collection (\`/chats\`)
\`\`\`typescript
interface Chat {
  id: string; // path /chats/{chatId}
  productId: string;
  buyerId: string;
  sellerId: string;
  lastMessageText: string;
  lastUpdated: timestamp;
  unreadCount: {
    [userId: string]: number;
  };
}

// Subcollection path: /chats/{chatId}/messages
interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: timestamp;
  offer?: {
    offerPrice: number;
    status: 'pending' | 'accepted' | 'declined';
  }
}
\`\`\``;

export const docsApiStructure = `### API Route Architecture (REST API Endpoints)

JWT authentication header is required on all endpoints: \`Authorization: Bearer <JWT_TOKEN>\`.

#### Auth Endpoints
* **POST** \`/api/auth/register\` - Create new account (hashing with bcrypt, fires FCM initialization)
* **POST** \`/api/auth/login\` - Login and return JWT token + user model
* **GET** \`/api/auth/me\` - Verify authentication and acquire core settings

#### Product Listings
* **GET** \`/api/products\` - Query products. Query params: \`category\`, \`condition\`, \`search\`, \`latitude\`, \`longitude\`, \`radius\`, \`sort\`.
* **POST** \`/api/products/create\` - Upload product metadata (requires auth). Multipart form payload.
* **POST** \`/api/products/images/upload\` - Media bucket storage uploader. Returns public CDN URLs.
* **GET** \`/api/products/:id\` - Fetch individual listing. Automatically increments \`views\` count.
* **PUT** \`/api/products/:id/sponsor\` - Sponsor a listing (requires dummy payment token).

#### Chat & Negotiation
* **GET** \`/api/chats\` - Get user's active chats (both buying and selling threads).
* **POST** \`/api/chats/initiate\` - Start a chat room between buyer and seller for a specific product.
* **POST** \`/api/chats/:id/messages/send\` - Send a text or offer. Automatically triggers FCM push notification to the recipient of the message.
* **POST** \`/api/chats/:id/offers/respond\` - Respond to price counter-offer (Accept/Decline).

#### Escrow Transactions & Orders
* **POST** \`/api/orders/checkout\` - Initiate secure digital payment escrow capture.
* **GET** \`/api/orders/:id\` - Monitor parcel/pickup milestone updates.
`;

export const docsSecurityFeatures = `### Security Practices & firestore.rules

#### 1. Security Overview
* **Transport Encryption**: 100% of external and internal service-to-service communication is wrapped in **HTTPS (TLS 1.3/AES-256)**.
* **SQL Injection**: Using type-safe query builders (like Drizzle or Sequelize) with param-controlled variables to completely lock out manual database sanitization holes.
* **Credential Protection**: All passwords undergo salted security hashing using **Argon2** or **bcrypt** with a CPU workload cost of 12 rounds in Node server-side logic before persisting.
* **Escrow Guarantee**: Monies captured during checking out are held in third-party gateway escrow until pickup confirmation QR is digitally scanned, fully preventing seller fraud.

#### 2. Firestore Security Rules (\`firestore.rules\`)
\`\`\`javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // User profile rules
    match /users/{userId} {
      allow read: if true; // anyone can look up reviews/badge statistics
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Product listing rules
    match /products/{productId} {
      allow read: if true; // anyone can search/view product items
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && resource.data.sellerId == request.auth.uid;
    }
    
    // Chat authorization boundaries
    match /chats/{chatId} {
      allow read: if request.auth != null && (resource.data.buyerId == request.auth.uid || resource.data.sellerId == request.auth.uid);
      allow create: if request.auth != null && request.resource.data.buyerId == request.auth.uid;
      allow update: if request.auth != null && (resource.data.buyerId == request.auth.uid || resource.data.sellerId == request.auth.uid);
      
      // Message subcollection rules
      match /messages/{messageId} {
        allow read, write: if request.auth != null && (get(/databases/$(database)/documents/chats/$(chatId)).data.buyerId == request.auth.uid || get(/databases/$(database)/documents/chats/$(chatId)).data.sellerId == request.auth.uid);
      }
    }
    
    // Blocked lists
    match /reports/{reportId} {
      allow create: if request.auth != null; // logged-in users can report fraud
      allow read, update, delete: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
  }
}
\`\`\``;

export const docsAndroidStructure = `### Android Native Architecture (Jetpack Compose / Gradle / Retrofit)

This applet includes the exact files and dependencies required to port our marketplace into a native Android app compiled with the latest SDK target tools.

#### 1. Android Dependencies (\`app/build.gradle\`)
\`\`\`gradle
dependencies {
    // Core Compose Dependencies
    implementation("androidx.compose.ui:ui:1.6.3")
    implementation("androidx.compose.material3:material3:1.2.0")
    implementation("androidx.compose.navigation:navigation-compose:2.7.7")
    
    // Hilt Dependency Injection
    implementation("com.google.dagger:hilt-android:2.51")
    kapt("com.google.dagger:hilt-compiler:2.51")
    
    // Media & Retrofit Engine
    implementation("com.squareup.retrofit2:retrofit:2.9.0")
    implementation("com.squareup.retrofit2:converter-gson:2.9.0")
    implementation("io.coil-kt:coil-compose:2.6.0") // Image loader from Unsplash/CDN
    
    // GeoLocation Bounding services
    implementation("com.google.android.gms:play-services-location:21.2.0")
    
    // Real-time Push notifications
    implementation("com.google.firebase:firebase-messaging-ktx:23.4.1")
}
\`\`\`

#### 2. Android Manifest Layout (\`app/src/main/AndroidManifest.xml\`)
\`\`\`xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.bazaar.marketplace">

    <!-- Location Permission for OLX style nearby search -->
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />

    <application
        android:name=".BazaarApplication"
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:theme="@style/Theme.Bazaar">
        
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:screenOrientation="portrait"
            android:theme="@style/Theme.Bazaar">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
\`\`\`

#### 3. Core Android Network API Service Client (\`ApiService.kt\`)
\`\`\`kotlin
package com.bazaar.marketplace.data.api

import retrofit2.http.*
import com.bazaar.marketplace.data.models.*

interface ApiService {
    @GET("api/products")
    suspend fun getProducts(
        @Query("category") category: String?,
        @Query("lat") lat: Double?,
        @Query("lng") lng: Double?,
        @Query("radius") radius: Double?
    ): List<ProductDto>

    @POST("api/products/create")
    @Multipart
    suspend fun createProduct(
        @Header("Authorization") token: String,
        @PartMap body: Map<String, RequestBody>,
        @Part images: List<MultipartBody.Part>
    ): ProductDto

    @POST("api/chats/initiate")
    suspend fun initiateChat(
        @Header("Authorization") token: String,
        @Body request: ChatInitiateBody
    ): ChatResponseDto
}
\`\`\`
`;

export const docsDeployment = `### Production Deployment Playbook

Follow these instructions to safely host and launch both the web frontend/backend service and mobile assets.

#### 1. Deployment and Containers hosting (Google Cloud Run)
Since our Express+Vite service is package-ready, you can deploy it directly under GCP's scale-to-zero container service:
\`\`\`bash
# Build the production optimized image using Google Cloud Build
gcloud builds submit --tag gcr.io/[PROJECT_ID]/bazaar-marketplace

# Deploy the image triggering automatic public URL creation
gcloud run deploy bazaar-marketplace \\
    --image gcr.io/[PROJECT_ID]/bazaar-marketplace \\
    --platform managed \\
    --region asia-southeast1 \\
    --allow-unauthenticated \\
    --update-env-vars GEMINI_API_KEY="YOUR_KEY_SECRETS_HERE",NODE_ENV="production"
\`\`\`

#### 2. Media Upload buckets (Google Cloud Storage CORS configuration)
For seamless direct profile or item photo uploads from our Android or Web client, establish high-security direct uploads matching:
\`\`\`json
[
  {
    "origin": ["*"],
    "method": ["GET", "POST", "PUT", "DELETE", "HEAD"],
    "responseHeader": ["Content-Type", "Authorization", "x-goog-meta-*"],
    "maxAgeSeconds": 3600
  }
]
\`\`\`
To apply this CORS statement to your GCS product-media bucket:
\`\`\`bash
gsutil cors set gcs-cors-rules.json gs://[YOUR_MEDIA_BUCKET_NAME]
\`\`\`
`;

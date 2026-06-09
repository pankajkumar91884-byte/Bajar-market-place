/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Category {
  ELECTRONICS = "Electronics",
  VEHICLES = "Vehicles",
  FURNITURE = "Furniture",
  CLOTHES = "Clothes",
  PROPERTY = "Property",
  BOOKS = "Books",
  OTHERS = "Others"
}

export enum Condition {
  NEW = "New",
  USED_LIKE_NEW = "Used - Like New",
  USED_GOOD = "Used - Good",
  USED_FAIR = "Used - Fair"
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  location: string;
  isVerified: boolean;
  memberSince: string;
  rating: number;
  reviewsCount: number;
}

export interface ProductImage {
  url: string;
  isDefault: boolean;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: Category;
  condition: Condition;
  location: string;
  latitude: number;
  longitude: number;
  sellerId: string;
  images: string[];
  videoUrl?: string;
  contactNumber: string;
  createdAt: string;
  isFeatured: boolean;
  isSponsored: boolean;
  views: number;
  favoritesCount: number;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  offerPrice?: number; // pricing negotiation offers
  offerStatus?: 'pending' | 'accepted' | 'declined';
  attachment?: {
    type: 'image' | 'video' | 'document';
    name: string;
    url: string;
  };
  status?: 'sent' | 'delivered' | 'seen';
}

export interface Chat {
  id: string;
  productId: string;
  buyerId: string;
  sellerId: string;
  messages: Message[];
  lastUpdated: string;
  phoneSharedByBuyer?: boolean;
  phoneSharedBySeller?: boolean;
}

export interface Review {
  id: string;
  productId: string;
  reviewerId: string;
  reviewerName: string;
  reviewerAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'chat' | 'offer' | 'system' | 'order';
  timestamp: string;
  read: boolean;
  linkProductId?: string;
}

export interface Order {
  id: string;
  productId: string;
  buyerId: string;
  sellerId: string;
  price: number;
  status: 'pending' | 'paid_escrow' | 'shipped' | 'delivered' | 'completed' | 'cancelled';
  deliveryOption: 'delivery' | 'pickup';
  address?: string;
  paymentMethod: 'card' | 'upi' | 'wallet' | 'cash_on_delivery';
  createdAt: string;
}

export interface Report {
  id: string;
  reporterId: string;
  reportedUserId: string;
  productId?: string;
  reason: string;
  details: string;
  timestamp: string;
  status: 'pending' | 'resolved';
}

export interface CallRecord {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  type: 'incoming' | 'outgoing';
  status: 'missed' | 'completed' | 'declined';
  timestamp: string;
  duration?: string;
}


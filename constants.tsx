
import React from 'react';
import { Bus, BusType, Notification } from './types';

export const COLORS = {
  primary: '#003d7c',
  secondary: '#1a5fb4',
  accent: '#f39c12',
  white: '#ffffff',
  gray: '#9ca3af',
  background: '#f8fafc'
};

export const MOCK_BUSES: Bus[] = [
  {
    id: '1',
    number: 'ND-2106',
    name: 'NCG Express',
    from: 'Colombo',
    to: 'Kandy',
    departureTime: '04.30 AM',
    arrivalTime: '07.00 AM',
    duration: '02h 30m',
    distance: '146 KM',
    price: 1200,
    type: BusType.SUPER_LUXURY,
    availableSeats: 20
  },
  {
    id: '2',
    number: 'ND-2210',
    name: 'Blue Wave',
    from: 'Colombo',
    to: 'Kandy',
    departureTime: '05.00 AM',
    arrivalTime: '07.30 AM',
    duration: '02h 30m',
    distance: '146 KM',
    price: 1000,
    type: BusType.LUXURY,
    availableSeats: 15
  },
  {
    id: '3',
    number: 'ND-4202',
    name: 'Swift Travel',
    from: 'Colombo',
    to: 'Kandy',
    departureTime: '05.30 AM',
    arrivalTime: '08.00 AM',
    duration: '02h 30m',
    distance: '146 KM',
    price: 600,
    type: BusType.SEMI_LUXURY,
    availableSeats: 24
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'alert',
    title: 'Bus Delayed',
    message: '122 Embilipitiya - Colombo bus is delayed by 15 minutes due to traffic congestion.',
    time: '02.30 PM',
    date: '2026.01.18'
  },
  {
    id: 'n2',
    type: 'notification',
    title: 'Bus Arriving Soon',
    message: '32 Matara - Colombo bus will arrive at your stop in 05 minutes.',
    time: '01.12 PM',
    date: '2026.01.18'
  },
  {
    id: 'n3',
    type: 'notification',
    title: 'Your Booked Successfully',
    message: 'Your ticket is booked successfully and saved in My Tickets. Please check your booking details.',
    time: '09.32 AM',
    date: '2026.01.18'
  }
];

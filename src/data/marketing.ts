import type { Campaign, EmailCampaign, SMSCampaign, SocialPost } from '@/types/erp';
import { pick, randInt, makeDate, makeFutureDate, companyNames } from './helpers';

export const campaigns: Campaign[] = Array.from({ length: 20 }, (_, i) => ({
  id: `CMP-${String(i + 1).padStart(4, '0')}`,
  name: pick(['Summer Sale', 'Product Launch Q4', 'Black Friday', 'New Year Promo', 'Spring Webinar', 'Customer Retention', 'Lead Gen Campaign', 'Brand Awareness', 'Holiday Special', 'Referral Program'], i),
  channel: pick(['Email', 'Social', 'SMS', 'Web'] as const, i),
  budget: randInt(5000, 50000, i + 1) * 10,
  spent: randInt(2000, 45000, i + 2) * 10,
  reach: randInt(10000, 500000, i + 3),
  conversions: randInt(50, 2000, i + 4),
  status: pick(['Draft', 'Running', 'Paused', 'Completed'] as const, i),
  startDate: makeDate(randInt(10, 60, i + 5)),
}));

export const emailCampaigns: EmailCampaign[] = Array.from({ length: 20 }, (_, i) => ({
  id: `EC-${String(i + 1).padStart(4, '0')}`,
  name: pick(['Weekly Newsletter', 'Product Update', 'Welcome Series', 'Re-engagement', 'Holiday Greeting', 'Event Invitation', 'Case Study', 'Tutorial Tips'], i),
  subject: pick(['Exclusive offer inside!', 'New features available now', 'Welcome to the family', 'We miss you!', 'Happy Holidays!', 'You are invited', 'How they did it', 'Tips & tricks for you'], i),
  recipients: randInt(500, 50000, i + 1),
  opened: randInt(100, 20000, i + 2),
  clicked: randInt(20, 5000, i + 3),
  bounced: randInt(5, 500, i + 4),
  status: pick(['Draft', 'Scheduled', 'Sent', 'Running'] as const, i),
  date: makeDate(randInt(1, 30, i + 5)),
}));

export const smsCampaigns: SMSCampaign[] = Array.from({ length: 15 }, (_, i) => ({
  id: `SMS-${String(i + 1).padStart(4, '0')}`,
  name: pick(['Flash Sale Alert', 'Appointment Reminder', 'Order Confirmation', 'Delivery Update', 'Event Reminder', 'Promo Code'], i),
  message: pick(['Flash sale! 24h only. Get 30% off with code FLASH30', 'Your appointment is confirmed for tomorrow at 10am', 'Your order #12345 has been confirmed', 'Your package is out for delivery', 'Reminder: Event starts at 6pm tomorrow', 'Use code SAVE15 for 15% off your next order'], i),
  recipients: randInt(200, 10000, i + 1),
  delivered: randInt(180, 9500, i + 2),
  status: pick(['Draft', 'Sent', 'Scheduled'] as const, i),
  date: makeDate(randInt(1, 14, i + 3)),
}));

export const socialPosts: SocialPost[] = Array.from({ length: 20 }, (_, i) => ({
  id: `SOC-${String(i + 1).padStart(4, '0')}`,
  platform: pick(['Twitter', 'LinkedIn', 'Facebook', 'Instagram'] as const, i),
  content: pick(['Excited to announce our new product line! 🚀', 'Great team meeting today. Big things coming!', 'Check out our latest blog post on industry trends', 'Thank you to all our customers for your support!', 'New case study: How we helped a client grow 300%', 'Join our webinar next week on best practices'], i),
  likes: randInt(10, 5000, i + 1),
  comments: randInt(0, 500, i + 2),
  shares: randInt(0, 300, i + 3),
  status: pick(['Published', 'Scheduled', 'Draft'] as const, i),
  date: makeDate(randInt(1, 20, i + 4)),
}));

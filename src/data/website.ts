import type { WebPage, BlogPost, FormBuilder, SEOPage } from '@/types/erp';
import { pick, randInt, makeDate, makeFutureDate, fullName } from './helpers';

export const webPages: WebPage[] = Array.from({ length: 15 }, (_, i) => ({
  id: `PG-${String(i + 1).padStart(4, '0')}`,
  title: pick(['Home', 'About Us', 'Services', 'Products', 'Pricing', 'Contact', 'Blog', 'Careers', 'FAQ', 'Privacy Policy', 'Terms of Service', 'Support', 'Documentation', 'Partners', 'Case Studies'], i),
  url: pick(['/', '/about', '/services', '/products', '/pricing', '/contact', '/blog', '/careers', '/faq', '/privacy', '/terms', '/support', '/docs', '/partners', '/case-studies'], i),
  status: pick(['Published', 'Draft', 'Archived'] as const, i),
  views: randInt(100, 50000, i + 1),
  updatedAt: makeDate(randInt(1, 90, i + 2)),
  author: fullName(i + 3),
}));

export const blogPosts: BlogPost[] = Array.from({ length: 20 }, (_, i) => ({
  id: `BLG-${String(i + 1).padStart(4, '0')}`,
  title: pick(['The Future of ERP Systems', '10 Ways to Boost Productivity', 'Industry Trends 2024', 'How to Choose the Right CRM', 'Digital Transformation Guide', 'Cloud vs On-Premise', 'Data Security Best Practices', 'Automation in Business', 'Customer Retention Strategies', 'Scaling Your Operations', 'AI in Enterprise Software', 'The ROI of ERP Implementation', 'Building a Data-Driven Culture', 'Supply Chain Optimization', 'Financial Planning Essentials', 'Remote Work Management', 'Agile for Non-Tech Teams', 'Sustainability in Business', 'The Power of Integration', 'Why UX Matters in B2B'], i),
  author: fullName(i + 1),
  category: pick(['Technology', 'Business', 'Industry', 'Product', 'Guides', 'News'], i),
  status: pick(['Published', 'Draft', 'Scheduled'] as const, i),
  views: randInt(50, 20000, i + 1),
  publishedAt: makeDate(randInt(5, 120, i + 2)),
}));

export const forms: FormBuilder[] = Array.from({ length: 10 }, (_, i) => ({
  id: `FRM-${String(i + 1).padStart(4, '0')}`,
  name: pick(['Contact Form', 'Newsletter Signup', 'Demo Request', 'Customer Survey', 'Job Application', 'Feedback Form', 'Event Registration', 'Quote Request', 'Support Ticket', 'Onboarding Survey'], i),
  submissions: randInt(10, 500, i + 1),
  status: i % 4 === 0 ? 'Inactive' : 'Active',
  updatedAt: makeDate(randInt(1, 60, i + 2)),
  fields: randInt(3, 12, i + 3),
}));

export const seoPages: SEOPage[] = Array.from({ length: 15 }, (_, i) => ({
  id: `SEO-${String(i + 1).padStart(4, '0')}`,
  page: pick(['Home', 'About', 'Services', 'Products', 'Pricing', 'Blog', 'Contact', 'Careers', 'FAQ', 'Support', 'Docs', 'Partners', 'Case Studies', 'Privacy', 'Terms'], i),
  score: randInt(30, 98, i + 1),
  keywords: randInt(3, 20, i + 2),
  issues: randInt(0, 15, i + 3),
  status: pick(['Good', 'Needs Work', 'Poor'] as const, i),
}));

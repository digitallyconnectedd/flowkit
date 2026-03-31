-- Seed categories
INSERT INTO public.categories (name, slug, description) VALUES
  ('Notion Templates', 'notion-templates', 'Ready-to-use Notion templates for productivity and organization'),
  ('Planners', 'planners', 'Digital planners for goal setting and time management'),
  ('Dashboards', 'dashboards', 'Visual dashboards for tracking progress and metrics'),
  ('Swipe Files', 'swipe-files', 'Curated collections of proven copywriting and design examples'),
  ('Checklists', 'checklists', 'Comprehensive checklists for various workflows')
ON CONFLICT (slug) DO NOTHING;

-- Seed sample products
INSERT INTO public.products (name, slug, description, short_description, price_in_cents, compare_at_price, category_id, image_url, is_published, featured) VALUES
  (
    'Ultimate Notion Workspace',
    'ultimate-notion-workspace',
    'A comprehensive Notion workspace template that includes project management, habit tracking, goal setting, and more. Perfect for entrepreneurs and creators looking to organize their entire digital life in one place.',
    'All-in-one Notion workspace for entrepreneurs',
    4900,
    7900,
    (SELECT id FROM public.categories WHERE slug = 'notion-templates'),
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80',
    true,
    true
  ),
  (
    'Content Creator Dashboard',
    'content-creator-dashboard',
    'Track your content performance across all platforms. Monitor engagement, schedule posts, and analyze growth with this powerful dashboard template.',
    'Track and grow your content empire',
    2900,
    4900,
    (SELECT id FROM public.categories WHERE slug = 'dashboards'),
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    true,
    true
  ),
  (
    'Annual Life Planner',
    'annual-life-planner',
    'Plan your entire year with intention. This digital planner includes monthly, weekly, and daily views, habit trackers, goal setting frameworks, and reflection prompts.',
    'Design your best year yet',
    3900,
    5900,
    (SELECT id FROM public.categories WHERE slug = 'planners'),
    'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80',
    true,
    true
  ),
  (
    'Email Marketing Swipe File',
    'email-marketing-swipe-file',
    'Over 100 proven email templates and subject lines that convert. Includes welcome sequences, sales emails, newsletters, and re-engagement campaigns.',
    '100+ high-converting email templates',
    1900,
    2900,
    (SELECT id FROM public.categories WHERE slug = 'swipe-files'),
    'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&q=80',
    true,
    false
  ),
  (
    'Product Launch Checklist',
    'product-launch-checklist',
    'Never miss a step in your product launch. This comprehensive checklist covers pre-launch, launch day, and post-launch activities with detailed instructions.',
    'Launch your product with confidence',
    1400,
    NULL,
    (SELECT id FROM public.categories WHERE slug = 'checklists'),
    'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80',
    true,
    false
  ),
  (
    'Finance Tracker Dashboard',
    'finance-tracker-dashboard',
    'Take control of your finances with this beautiful dashboard. Track income, expenses, investments, and savings goals all in one place.',
    'Master your personal finances',
    2400,
    3900,
    (SELECT id FROM public.categories WHERE slug = 'dashboards'),
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    true,
    false
  ),
  (
    'Weekly Review System',
    'weekly-review-system',
    'A powerful weekly review template inspired by GTD methodology. Reflect on your week, plan ahead, and continuously improve your productivity system.',
    'Reflect, review, and improve weekly',
    1900,
    NULL,
    (SELECT id FROM public.categories WHERE slug = 'notion-templates'),
    'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&q=80',
    true,
    false
  ),
  (
    'Social Media Content Calendar',
    'social-media-content-calendar',
    'Plan and organize your social media content months in advance. Includes content pillars, posting schedule templates, and engagement tracking.',
    'Plan your social media in advance',
    2400,
    3400,
    (SELECT id FROM public.categories WHERE slug = 'planners'),
    'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&q=80',
    true,
    true
  )
ON CONFLICT (slug) DO NOTHING;

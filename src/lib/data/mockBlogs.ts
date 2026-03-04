// src/lib/data/mockBlogs.ts

export interface Blog {
    slug: string;
    name: string;
    title: string;
    description: string;
    heroImage?: string; // optional – can be placeholder URL
    content: string;    // simple markdown-like or plain text for demo
    posts: Array<{
        id: string;
        title: string;
        excerpt: string;
        date: string;
    }>;
}

const mockBlogs: Blog[] = [
    {
        slug: 'tech-blog',
        name: 'Tech Insights',
        title: 'Tech Blog – Latest in Technology',
        description: 'Deep dives into AI, web development, cloud, and modern frontend trends.',
        heroImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800',
        content: 'Welcome to the Tech Blog. Here we explore cutting-edge technologies...',
        posts: [
            {
                id: '1',
                title: 'Next.js 15: What’s New in 2026',
                excerpt: 'Turbopack improvements, better partial prerendering, and React 19 support...',
                date: '2026-02-15',
            },
            {
                id: '2',
                title: 'Why Server Components Are the Future',
                excerpt: 'Reducing client-side JS bundle size dramatically...',
                date: '2026-01-28',
            },
        ],
    },
    {
        slug: 'travel-blog',
        name: 'Wanderlust Diaries',
        title: 'Travel Blog – Explore the World',
        description: 'Stories, tips, and hidden gems from around the globe.',
        heroImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200',
        content: 'Pack your bags! This blog is your guide to unforgettable adventures...',
        posts: [
            {
                id: '1',
                title: '10 Days in Spiti Valley – 2026 Guide',
                excerpt: 'Cold desert beauty, ancient monasteries, and epic roads...',
                date: '2026-03-01',
            },
            {
                id: '2',
                title: 'Budget Backpacking in Southeast Asia',
                excerpt: 'Under ₹50,000 for 3 weeks – updated prices...',
                date: '2026-02-10',
            },
        ],
    },
    {
        slug: 'design-blog',
        name: 'Pixel Craft',
        title: 'Design Blog – UI/UX & Visuals',
        description: 'Thoughts on product design, typography, motion, and creative tools.',
        heroImage: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800',
        content: 'Design is how it works. Let’s talk about thoughtful interfaces...',
        posts: [
            {
                id: '1',
                title: 'Dark Mode Done Right in 2026',
                excerpt: 'True black, semantic colors, and accessibility wins...',
                date: '2026-02-20',
            },
            {
                id: '2',
                title: 'Figma → Code: Plugins You Need',
                excerpt: 'Anima, Builder.io, Locofy – quick comparison...',
                date: '2026-01-05',
            },
        ],
    },
];

// Helper function – used in pages & metadata
export async function getBlogBySlug(slug: string): Promise<Blog | undefined> {
    // Simulate async (in real app this could be DB / CMS fetch)
    await new Promise((resolve) => setTimeout(resolve, 300)); // fake network delay

    return mockBlogs.find((blog) => blog.slug === slug);
}

export async function getAllBlogSlugs(): Promise<string[]> {
    return mockBlogs.map((b) => b.slug);
}
// middleware.ts
import { NextResponse, type NextRequest } from 'next/server';

// Map header values → actual blog slug paths
// You can expand this or load from config/data later
const blogMapping: Record<string, string> = {
  tech: 'tech-blog',
  travel: 'travel-blog',
  design: 'design-blog',
  // Add more blogs here as needed
};

export function middleware(request: NextRequest) {
  // Get the custom header (case-insensitive)
  const blogKey = request.headers.get('x-blog-domain')?.toLowerCase()?.trim();

  if (!blogKey || !blogMapping[blogKey]) {
    // No valid header → continue to normal routing
    // (e.g. direct access to /tech-blog still works for testing)
    return NextResponse.next();
  }

  const targetSlug = blogMapping[blogKey];

  // Clone the URL and rewrite the pathname to the dynamic blog route
  const url = request.nextUrl.clone();

  // Preserve any sub-path (e.g. if someone requests /about, rewrite to /tech-blog/about)
  // But for this task, most requests will be root-level, so simple replacement works
  if (url.pathname === '/' || url.pathname === '') {
    url.pathname = `/${targetSlug}`;
  } else {
    // Optional: append the requested path to the blog slug
    // e.g. /contact → /tech-blog/contact (if you add nested routes later)
    url.pathname = `/${targetSlug}${url.pathname}`;
  }

  // Perform the rewrite → serves content from the new path but keeps original URL in browser
  return NextResponse.rewrite(url);
}

// Optional: Run middleware only on relevant paths
// Skip static files, api routes, _next, etc. for performance
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico
     * - public files (images, etc.)
     * - api routes (if you don't want middleware on them)
     */
    '/((?!_next/static|_next/image|favicon.ico|api/|public/).*)',
    // Also include root
    '/',
  ],
};
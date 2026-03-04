import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import {
    Container,
    Typography,
    Box,
    Card,
    CardContent,
    List,
    Divider,
    Chip,
} from '@mui/material';
;
import HeavySidebar from '../../components/common/HeavySidebarClient';
import { getBlogBySlug } from '@/lib/data/mockBlogs';
interface Props {
    params: { blogSlug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const resolvedParams = await params;
    const blog = await getBlogBySlug(resolvedParams.blogSlug);

    if (!blog) {
        return {
            title: 'Blog Not Found – HyperBlog',
            description: 'The requested blog could not be found.',
        };
    }

    return {
        title: blog.title,
        description: blog.description,
        openGraph: {
            title: blog.title,
            description: blog.description,
            images: blog.heroImage ? [{ url: blog.heroImage }] : undefined,
        },
    };
}

export default async function BlogPage({ params }: Props) {
    const resolvedParams = await params;
    const blog = await getBlogBySlug(resolvedParams.blogSlug);

    if (!blog) {
        notFound();
    }

    return (
        <Container maxWidth="xl" sx={{ py: { xs: 4, md: 8 } }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '3fr 1fr' }, gap: 4 }}>
                {/* Main content */}
                <Box>
                    {blog.heroImage && (
                        <Box
                            sx={{
                                position: 'relative',
                                height: { xs: 240, md: 400 },
                                mb: 4,
                                borderRadius: 2,
                                overflow: 'hidden',
                            }}
                        >
                            <Image
                                src={blog.heroImage}
                                alt={blog.name}
                                fill
                                style={{ objectFit: 'cover' }}
                                priority
                            />
                        </Box>
                    )}

                    <Typography variant="h3" component="h1" gutterBottom>
                        {blog.name}
                    </Typography>

                    <Typography variant="subtitle1" color="text.secondary" paragraph>
                        {blog.description}
                    </Typography>

                    <Divider sx={{ my: 4 }} />

                    <Typography variant="h5" gutterBottom sx={{ mt: 2 }}>
                        Recent Posts
                    </Typography>

                    {blog.posts.map((post) => (
                        <Card
                            key={post.id}
                            variant="outlined"
                            sx={{
                                mb: 2,
                                transition: 'all 0.2s',
                                '&:hover': { boxShadow: 4, borderColor: 'primary.main' },
                            }}
                        >
                            <CardContent>
                                <Typography variant="h6" component="h2" gutterBottom>
                                    {post.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" paragraph>
                                    {post.excerpt}
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                                    <Chip label={post.date} size="small" color="primary" variant="outlined" />
                                </Box>
                            </CardContent>
                        </Card>
                    ))}

                    <Box sx={{ mt: 6, p: 3, bgcolor: 'background.paper', borderRadius: 2 }}>
                        <Typography variant="body1">{blog.content}</Typography>
                    </Box>
                </Box>

                {/* Sidebar – dynamic */}
                <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                    <HeavySidebar />
                </Box>
            </Box>
        </Container>
    );
}
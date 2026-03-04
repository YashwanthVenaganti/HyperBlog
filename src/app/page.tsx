import { Container, Typography, Button, Box } from '@mui/material';

export default function Home() {
  return (
    <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
      <Typography variant="h2" component="h1" gutterBottom>
        Welcome to HyperBlog
      </Typography>
      <Typography variant="h5" color="text.secondary" paragraph sx={{ mb: 6 }}>
        A multi-blog platform powered by Next.js • Access different blogs via custom headers
      </Typography>
      <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Button variant="contained" size="large" href="/tech-blog">
          Tech Blog
        </Button>
        <Button variant="contained" size="large" href="/travel-blog">
          Travel Blog
        </Button>
        <Button variant="contained" size="large" href="/design-blog">
          Design Blog
        </Button>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 8 }}>
        Try adding header <code>x-blog-domain: tech</code> to see magic rewrite
      </Typography>
    </Container>
  );
}
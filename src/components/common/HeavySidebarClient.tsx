'use client';

import dynamic from 'next/dynamic';
import { Box, Typography } from '@mui/material';

const HeavySidebar = dynamic(
    () => import('./HeavySidebar'),
    {
        ssr: false,
        loading: () => (
            <Box sx={{ p: 3, bgcolor: 'grey.100', borderRadius: 2, minHeight: 300 }}>
                <Typography>Loading analytics sidebar...</Typography>
            </Box>
        ),
    }
);

export default HeavySidebar;

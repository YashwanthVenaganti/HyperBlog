'use client';

import { useState, useEffect } from 'react';
import { Box, Typography, Paper, List, ListItem, ListItemText } from '@mui/material';

const simulateHeavyLoad = () => {
  console.log('Heavy component loaded – imagine Chart.js + 500KB bundle here');
};

export default function HeavySidebar() {
  const [data, setData] = useState<string[]>([]);

  useEffect(() => {
    simulateHeavyLoad();
    setTimeout(() => {
      setData([
        'Analytics: 1.2k views today',
        'Popular post: Next.js 15 Features',
        'Trending tag: #ReactServerComponents',
        'Subscriber count: +89 this week',
      ]);
    }, 800);
  }, []);

  return (
    <Paper elevation={3} sx={{ p: 3, height: '100%', minHeight: 300 }}>
      <Typography variant="h6" gutterBottom>
        Sidebar Analytics (Heavy Component)
      </Typography>

      <List dense>
        {data.map((item, index) => (
          <ListItem key={index}>
            <ListItemText primary={item} />
          </ListItem>
        ))}
      </List>

      <Typography variant="caption" color="text.secondary">
        (This component is dynamically imported – bloat initial bundle)
      </Typography>
    </Paper>
  );
}
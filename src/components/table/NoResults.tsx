import React from 'react';
import { Box, Typography } from '@mui/material';
import { SearchX } from 'lucide-react';

export const NoResults: React.FC = () => (
  <Box display="flex" flexDirection="column" alignItems="center" py={8} gap={2}>
    <SearchX size={48} strokeWidth={1} color="#9e9e9e" />
    <Typography variant="h6" color="text.secondary">No results found</Typography>
    <Typography variant="body2" color="text.disabled">Try adjusting your filters</Typography>
  </Box>
);

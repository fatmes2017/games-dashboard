'use client';

import { Skeleton, Box, SimpleGrid } from '@chakra-ui/react';

export default function GameSkeleton() {
  return (
    <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={6}>
      {[...Array(8)].map((_, i) => (
        <Box key={i} bg="white" borderRadius="xl" overflow="hidden" boxShadow="sm">
          <Skeleton height="200px" />
          <Box p={4}>
            <Skeleton height="20px" mb={3} />
            <Skeleton height="16px" mb={2} width="70%" />
            <Skeleton height="16px" width="50%" />
          </Box>
        </Box>
      ))}
    </SimpleGrid>
  );
}
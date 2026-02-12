'use client'; 
import { Box, Spinner, VStack, Text } from '@chakra-ui/react';

export default function Loading() {
  return (
    <Box h="100vh" display="flex" alignItems="center" justifyContent="center">
      <VStack spacing={4}>
        <Spinner
          thickness="4px"
          speed="0.65s"
          emptyColor="gray.200"
          color="blue.500"
          size="xl"
        />
        <Text color="gray.600">در حال بارگذاری...</Text>
      </VStack>
    </Box>
  );
}
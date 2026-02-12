'use client';

import { Box, Heading, Text, Button, VStack, Container } from '@chakra-ui/react';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container maxW="container.md" py={20}>
      <VStack spacing={8} textAlign="center">
        <Heading size="2xl" color="red.600">
          ⚠️ خطا
        </Heading>
        <Heading size="xl">مشکلی پیش آمده است</Heading>
        <Text color="gray.600" fontSize="lg">
          {error.message || 'خطای ناشناخته'}
        </Text>
        <Button colorScheme="blue" size="lg" onClick={reset} mt={4}>
          تلاش مجدد
        </Button>
      </VStack>
    </Container>
  );
}
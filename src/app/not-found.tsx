'use client';

import { Box, Heading, Text, Button, VStack, Container } from '@chakra-ui/react';
import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <Container maxW="container.md" py={20}>
      <VStack spacing={8} textAlign="center">
        <Heading size="4xl" color="blue.600">
          ۴۰۴
        </Heading>
        <Heading size="xl">صفحه مورد نظر یافت نشد</Heading>
        <Text color="gray.600" fontSize="lg">
          صفحه‌ای که به دنبال آن هستید وجود ندارد یا حذف شده است.
        </Text>
        <Button
          as={Link}
          href="/"
          leftIcon={<Home size={18} />}
          colorScheme="blue"
          size="lg"
          mt={4}
        >
          بازگشت به خانه
        </Button>
      </VStack>
    </Container>
  );
}
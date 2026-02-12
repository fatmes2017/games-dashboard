'use client';

import {
  Box,
  Button,
  Container,
  Heading,
  Text,
  VStack,
  Card,
  CardBody,
  Badge,
  HStack,
} from '@chakra-ui/react';

export default function TestChakraPage() {
  return (
    <Container maxW="container.xl" py={10}>
      <VStack spacing={6}>
        <Heading color="blue.600" size="2xl">
          🎮 تست Chakra UI
        </Heading>
        
        <Card w="full" variant="outline">
          <CardBody>
            <VStack spacing={4} align="stretch">
              <Text fontSize="lg" fontWeight="bold">
                اگر این صفحه را می‌بینید، Chakra UI با موفقیت نصب شده است!
              </Text>
              
              <HStack spacing={4} wrap="wrap">
                <Button colorScheme="blue">دکمه آبی</Button>
                <Button colorScheme="green">دکمه سبز</Button>
                <Button colorScheme="red">دکمه قرمز</Button>
                <Button variant="outline" colorScheme="purple">
                  دکمه حاشیه‌ای
                </Button>
              </HStack>
              
              <HStack spacing={2}>
                <Badge colorScheme="green">موفق</Badge>
                <Badge colorScheme="red">خطا</Badge>
                <Badge colorScheme="yellow">هشدار</Badge>
                <Badge colorScheme="blue">اطلاعات</Badge>
                <Badge colorScheme="purple">ویژه</Badge>
              </HStack>
              
              <Box p={4} bg="gray.100" borderRadius="md">
                <Text>این یک باکس با استایل Chakra UI است</Text>
              </Box>
            </VStack>
          </CardBody>
        </Card>
      </VStack>
    </Container>
  );
}
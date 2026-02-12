'use client';

import {
  Box,
  Grid,
  Input,
  Select,
  Stack,
  Text,
  Image,
  Card,
  CardBody,
  Heading,
  Button,
  Flex,
  HStack,
  Badge,
  VStack,
} from '@chakra-ui/react';
import { useQuery } from '@tanstack/react-query';
import { productsAPI } from '@/services/dummyjson';
import { useState } from 'react';
import { formatPrice } from '@/utils/helpers';

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortOrder, setSortOrder] = useState('');

  const { data: productsPageResponse } = useQuery({
    queryKey: ['products-page'],
    queryFn: () => productsAPI.getAll(),
  });

  const productsData = productsPageResponse?.data;
  const productsList = productsData?.products || [];

  const filteredProducts = productsList
    .filter((p: any) => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      (selectedCategory ? p.category === selectedCategory : true)
    )
    .sort((a: any, b: any) => {
      if (sortOrder === 'price-asc') return a.price - b.price;
      if (sortOrder === 'price-desc') return b.price - a.price;
      if (sortOrder === 'title') return a.title.localeCompare(b.title);
      return 0;
    });

  const categories = [...new Set(productsList.map((p: any) => p.category))];

  return (
    <Box p={6}>
      <VStack spacing={6} align="stretch">
        <Heading size="lg">محصولات</Heading>
        
        <HStack spacing={4}>
          <Input
            placeholder="جستجوی محصول..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            maxW="400px"
          />
          
          <Select 
            placeholder="همه دسته‌ها"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            w="200px"
          >
            {categories.map((cat: string) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </Select>
          
          <Select 
            placeholder="مرتب‌سازی"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            w="200px"
          >
            <option value="title">نام</option>
            <option value="price-asc">قیمت: کم به زیاد</option>
            <option value="price-desc">قیمت: زیاد به کم</option>
          </Select>
        </HStack>

        <Grid templateColumns="repeat(auto-fill, minmax(250px, 1fr))" gap={6}>
          {filteredProducts.map((product: any) => (
            <Card key={product.id} _hover={{ transform: 'translateY(-4px)', boxShadow: 'xl' }} transition="all 0.3s">
              <CardBody>
                <Image 
                  src={product.thumbnail} 
                  alt={product.title}
                  borderRadius="lg"
                  h="200px"
                  w="100%"
                  objectFit="cover"
                />
                <Stack mt={4} spacing={2}>
                  <Heading size="md" noOfLines={1}>{product.title}</Heading>
                  <Text color="gray.600" fontSize="sm" noOfLines={2}>{product.description}</Text>
                  <HStack justify="space-between" align="center">
                    <Badge colorScheme="blue">{product.category}</Badge>
                    <Text color="blue.600" fontWeight="bold" fontSize="lg">
                      {formatPrice(product.price)}
                    </Text>
                  </HStack>
                  <Button colorScheme="blue" size="sm" mt={2}>
                    مشاهده جزئیات
                  </Button>
                </Stack>
              </CardBody>
            </Card>
          ))}
        </Grid>
      </VStack>
    </Box>
  );
}
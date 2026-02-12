'use client';

import {
  Box,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Card,
  CardBody,
  Heading,
  Text,
  HStack,
  VStack,
  Badge,
  Button,
  Avatar,
  Flex,
  Icon,
  useColorModeValue,
} from '@chakra-ui/react';
import {
  Users,
  ShoppingBag,
  Gamepad2,
  DollarSign,
  TrendingUp,
} from 'lucide-react';

import { useGamesList } from '@/hooks/useGames';
import Link from 'next/link';
import { useUsersList } from '@/hooks/useUsers';
import { useProductsList } from '@/hooks/useProducts';

export default function DashboardPage() {
  const bgCard = useColorModeValue('white', 'gray.700');

  const { data: dashboardUsersData } = useUsersList();
  const { data: dashboardProductsData } = useProductsList();
  const { data: dashboardGamesData } = useGamesList({ 
    ordering: '-rating', 
    page_size: 5,
    search: '',
    platforms: [],
    genres: [],
    metacritic: [0, 100]
  });

  const stats = [
    {
      title: 'کل کاربران',
      value: dashboardUsersData?.users?.length || 0,
      icon: Users,
      change: 12,
      trend: 'up',
      color: 'blue',
    },
    {
      title: 'کل محصولات',
      value: dashboardProductsData?.products?.length || 0,
      icon: ShoppingBag,
      change: 8,
      trend: 'up',
      color: 'green',
    },
    {
      title: 'بازی‌های فعال',
      value: '۲۵۰+',
      icon: Gamepad2,
      change: 15,
      trend: 'up',
      color: 'purple',
    },
    {
      title: 'فروش امروز',
      value: '۳,۴۵۰,۰۰۰',
      icon: DollarSign,
      change: 2.5,
      trend: 'down',
      color: 'orange',
    },
  ];

  const recentUsers = dashboardUsersData?.users?.slice(0, 5) || [];
  const recentProducts = dashboardProductsData?.products?.slice(0, 5) || [];
  const popularGames = dashboardGamesData?.results?.slice(0, 5) || [];

  return (
    <VStack spacing={6} align="stretch">
      <Flex justify="space-between" align="center">
        <Box>
          <Heading size="lg">داشبورد</Heading>
          <Text color="gray.500">به پنل مدیریت خوش آمدید</Text>
        </Box>
        <HStack spacing={4}>
          <Button
            colorScheme="blue"
            leftIcon={<TrendingUp size={18} />}
            as={Link}
            href="/reports"
          >
            گزارش‌گیری
          </Button>
        </HStack>
      </Flex>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
        {stats.map((stat, index) => (
          <Card key={index} bg={bgCard} boxShadow="sm" _hover={{ boxShadow: 'md' }}>
            <CardBody>
              <HStack justify="space-between" mb={4}>
                <Box
                  p={3}
                  bg={`${stat.color}.50`}
                  color={`${stat.color}.600`}
                  borderRadius="lg"
                >
                  <Icon as={stat.icon} boxSize={6} />
                </Box>
                <Stat>
                  <StatNumber fontSize="2xl">{stat.value}</StatNumber>
                  <StatLabel fontSize="sm">{stat.title}</StatLabel>
                </Stat>
              </HStack>
              <StatHelpText>
                <StatArrow type={stat.trend === 'up' ? 'increase' : 'decrease'} />
                {Math.abs(stat.change)}% نسبت به دیروز
              </StatHelpText>
            </CardBody>
          </Card>
        ))}
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
        <Card bg={bgCard}>
          <CardBody>
            <Flex justify="space-between" align="center" mb={4}>
              <Heading size="md">آخرین کاربران</Heading>
              <Button as={Link} href="/users" variant="ghost" size="sm">
                مشاهده همه
              </Button>
            </Flex>
            <VStack spacing={4} align="stretch">
              {recentUsers.map((user: any) => (
                <HStack key={user.id} justify="space-between">
                  <HStack spacing={3}>
                    <Avatar
                      size="sm"
                      name={`${user.firstName} ${user.lastName}`}
                      src={user.image}
                    />
                    <Box>
                      <Text fontWeight="bold">
                        {user.firstName} {user.lastName}
                      </Text>
                      <Text fontSize="sm" color="gray.500">
                        {user.email}
                      </Text>
                    </Box>
                  </HStack>
                  <Badge colorScheme="green">جدید</Badge>
                </HStack>
              ))}
            </VStack>
          </CardBody>
        </Card>

        <Card bg={bgCard}>
          <CardBody>
            <Flex justify="space-between" align="center" mb={4}>
              <Heading size="md">آخرین محصولات</Heading>
              <Button as={Link} href="/products" variant="ghost" size="sm">
                مشاهده همه
              </Button>
            </Flex>
            <VStack spacing={4} align="stretch">
              {recentProducts.map((product: any) => (
                <HStack key={product.id} justify="space-between">
                  <HStack spacing={3}>
                    <Box
                      w="40px"
                      h="40px"
                      bg="gray.100"
                      borderRadius="md"
                      overflow="hidden"
                    >
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Box>
                    <Box>
                      <Text fontWeight="bold">{product.title}</Text>
                      <Text fontSize="sm" color="gray.500">
                        {product.brand}
                      </Text>
                    </Box>
                  </HStack>
                  <Text fontWeight="bold" color="blue.600">
                    {product.price.toLocaleString('fa-IR')} تومان
                  </Text>
                </HStack>
              ))}
            </VStack>
          </CardBody>
        </Card>
      </SimpleGrid>

      <Card bg={bgCard}>
        <CardBody>
          <Flex justify="space-between" align="center" mb={4}>
            <Heading size="md">بازی‌های محبوب</Heading>
            <Button as={Link} href="/games" variant="ghost" size="sm">
              مشاهده همه
            </Button>
          </Flex>
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3, xl: 5 }} spacing={4}>
            {popularGames.map((game: any) => (
              <Link href={`/games/${game.id}`} key={game.id}>
                <Box
                  position="relative"
                  borderRadius="lg"
                  overflow="hidden"
                  cursor="pointer"
                  _hover={{ transform: 'scale(1.02)' }}
                  transition="all 0.2s"
                >
                  <img
                    src={game.background_image}
                    alt={game.name}
                    style={{ width: '100%', height: '150px', objectFit: 'cover' }}
                  />
                  <Box
                    position="absolute"
                    bottom={0}
                    left={0}
                    right={0}
                    p={3}
                    bgGradient="linear(to-t, blackAlpha.800, transparent)"
                    color="white"
                  >
                    <Text fontWeight="bold" noOfLines={1}>
                      {game.name}
                    </Text>
                    <HStack justify="space-between" mt={1}>
                      <Badge colorScheme="yellow">{game.rating}</Badge>
                      <Text fontSize="xs">{game.released?.slice(0, 4)}</Text>
                    </HStack>
                  </Box>
                </Box>
              </Link>
            ))}
          </SimpleGrid>
        </CardBody>
      </Card>
    </VStack>
  );
}
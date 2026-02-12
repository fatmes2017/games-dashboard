'use client';

import {
  Box,
  VStack,
  Text,
  Flex,
  Divider,
  Badge,
  Tooltip,
} from '@chakra-ui/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Users,
  ShoppingBag,
  Gamepad2,
  Settings,
  BarChart3,
  HelpCircle,
  LogOut,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const menuItems = [
  { icon: Home, label: 'داشبورد', href: '/dashboard' },
  { icon: ShoppingBag, label: 'محصولات', href: '/products', badge: 'جدید' },
  { icon: Users, label: 'کاربران', href: '/users' },
  { icon: Gamepad2, label: 'بازی‌ها', href: '/games' },
  { icon: BarChart3, label: 'گزارشات', href: '/reports' },
  { icon: Settings, label: 'تنظیمات', href: '/settings' },
];

const bottomMenuItems = [
  { icon: HelpCircle, label: 'راهنما', href: '/help' },
];

interface SidebarProps {
  isCollapsed?: boolean;
}

export default function Sidebar({ isCollapsed = false }: SidebarProps) {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <Box
      as="nav"
      bg="white"
      borderLeft="1px"
      borderColor="gray.200"
      h="100vh"
      position="fixed"
      right={0}
      top={0}
      w={isCollapsed ? '80px' : '280px'}
      transition="width 0.2s"
      overflowY="auto"
    >
      <VStack spacing={8} align="stretch" h="full">
        <Flex px={6} py={6} align="center" justify={isCollapsed ? 'center' : 'flex-start'}>
          <Box
            w={8}
            h={8}
            bg="blue.600"
            borderRadius="lg"
            display="flex"
            alignItems="center"
            justifyContent="center"
            color="white"
            fontWeight="bold"
            fontSize="xl"
          >
            G
          </Box>
          {!isCollapsed && (
            <Text fontSize="xl" fontWeight="bold" mr={3} color="blue.600">
              گیم‌دش
            </Text>
          )}
        </Flex>

        <VStack spacing={1} align="stretch" px={3}>
          {menuItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            
            return (
              <Tooltip
                key={item.href}
                label={item.label}
                placement="left"
                isDisabled={!isCollapsed}
              >
                <Link href={item.href}>
                  <Flex
                    align="center"
                    justify={isCollapsed ? 'center' : 'flex-start'}
                    px={4}
                    py={3}
                    borderRadius="lg"
                    bg={isActive ? 'blue.50' : 'transparent'}
                    color={isActive ? 'blue.600' : 'gray.700'}
                    _hover={{
                      bg: isActive ? 'blue.100' : 'gray.100',
                    }}
                    transition="all 0.2s"
                  >
                    <item.icon size={20} />
                    {!isCollapsed && (
                      <>
                        <Text mr={3} fontWeight={isActive ? 'bold' : 'medium'}>
                          {item.label}
                        </Text>
                        {item.badge && (
                          <Badge colorScheme="red" mr="auto" fontSize="xs">
                            {item.badge}
                          </Badge>
                        )}
                      </>
                    )}
                  </Flex>
                </Link>
              </Tooltip>
            );
          })}
        </VStack>

        <Divider />

        <VStack spacing={1} align="stretch" px={3}>
          {bottomMenuItems.map((item) => (
            <Tooltip
              key={item.href}
              label={item.label}
              placement="left"
              isDisabled={!isCollapsed}
            >
              <Link href={item.href}>
                <Flex
                  align="center"
                  justify={isCollapsed ? 'center' : 'flex-start'}
                  px={4}
                  py={3}
                  borderRadius="lg"
                  color="gray.700"
                  _hover={{ bg: 'gray.100' }}
                >
                  <item.icon size={20} />
                  {!isCollapsed && <Text mr={3}>{item.label}</Text>}
                </Flex>
              </Link>
            </Tooltip>
          ))}

          <Tooltip label="خروج" placement="left" isDisabled={!isCollapsed}>
            <Flex
              align="center"
              justify={isCollapsed ? 'center' : 'flex-start'}
              px={4}
              py={3}
              borderRadius="lg"
              color="red.500"
              _hover={{ bg: 'red.50' }}
              cursor="pointer"
              onClick={logout}
            >
              <LogOut size={20} />
              {!isCollapsed && <Text mr={3}>خروج</Text>}
            </Flex>
          </Tooltip>
        </VStack>
      </VStack>
    </Box>
  );
}
'use client';

import {
  Box,
  Flex,
  HStack,
  IconButton,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Text,
  Badge,
  Input,
  InputGroup,
  InputLeftElement,
  useColorMode,
} from '@chakra-ui/react';
import {
  Menu as MenuIcon,
  Bell,
  Search,
  Moon,
  Sun,
  LogOut,
  User,
  Settings,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const { user, logout } = useAuth();
  const { colorMode, toggleColorMode } = useColorMode();
  const router = useRouter();

  return (
    <Box
      as="header"
      bg="white"
      borderBottom="1px"
      borderColor="gray.200"
      px={6}
      py={4}
      position="sticky"
      top={0}
      zIndex={10}
    >
      <Flex justify="space-between" align="center">
        <HStack spacing={4}>
          <IconButton
            aria-label="Menu"
            icon={<MenuIcon size={20} />}
            onClick={onMenuClick}
            variant="ghost"
            display={{ base: 'flex', md: 'none' }}
          />
          
          <InputGroup maxW="400px" display={{ base: 'none', md: 'flex' }}>
            <InputLeftElement pointerEvents="none">
              <Search size={18} color="gray.400" />
            </InputLeftElement>
            <Input
              placeholder="جستجو در داشبورد..."
              borderRadius="full"
              bg="gray.50"
              border="none"
              _focus={{
                bg: 'white',
                boxShadow: 'outline',
              }}
            />
          </InputGroup>
        </HStack>

        <HStack spacing={3}>
          <IconButton
            aria-label="Notifications"
            icon={<Bell size={20} />}
            variant="ghost"
            position="relative"
          >
            <Badge
              position="absolute"
              top="-5px"
              right="-5px"
              colorScheme="red"
              borderRadius="full"
              size="sm"
              px={1.5}
            >
              3
            </Badge>
          </IconButton>

          <IconButton
            aria-label="Toggle theme"
            icon={colorMode === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            onClick={toggleColorMode}
            variant="ghost"
          />

          <Menu>
            <MenuButton>
              <HStack spacing={3}>
                <Avatar
                  size="sm"
                  name={`${user?.firstName} ${user?.lastName}`}
                  src={user?.image}
                />
                <Box display={{ base: 'none', md: 'block' }} textAlign="right">
                  <Text fontWeight="bold" fontSize="sm">
                    {user?.firstName} {user?.lastName}
                  </Text>
                  <Text fontSize="xs" color="gray.500">
                    {user?.email}
                  </Text>
                </Box>
                <ChevronDown size={16} />
              </HStack>
            </MenuButton>
            <MenuList>
              <MenuItem onClick={() => router.push('/profile')}>
                <HStack spacing={2}>
                  <User size={16} />
                  <Text>پروفایل</Text>
                </HStack>
              </MenuItem>
              <MenuItem onClick={() => router.push('/settings')}>
                <HStack spacing={2}>
                  <Settings size={16} />
                  <Text>تنظیمات</Text>
                </HStack>
              </MenuItem>
              <MenuDivider />
              <MenuItem onClick={logout} color="red.500">
                <HStack spacing={2}>
                  <LogOut size={16} />
                  <Text>خروج</Text>
                </HStack>
              </MenuItem>
            </MenuList>
          </Menu>
        </HStack>
      </Flex>
    </Box>
  );
}
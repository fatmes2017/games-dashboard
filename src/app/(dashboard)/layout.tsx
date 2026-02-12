'use client';

import { Box, Flex, useDisclosure, Drawer, DrawerOverlay, DrawerContent } from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // ✅ بررسی احراز هویت
  useEffect(() => {
    console.log('Dashboard Layout - Auth State:', { isAuthenticated, loading });
    
    if (!loading && !isAuthenticated) {
      console.log('Dashboard Layout - Not authenticated, redirecting to login...');
      router.push('/login');
    }
  }, [isAuthenticated, loading, router]);

  // ✅ نمایش لودینگ
  if (loading) {
    return (
      <Flex h="100vh" align="center" justify="center">
        <Box>در حال بارگذاری...</Box>
      </Flex>
    );
  }

  // ✅ اگر احراز هویت نشده، چیزی نمایش نده
  if (!isAuthenticated) {
    return null;
  }

  return (
    <Flex minH="100vh" bg="gray.50">
      {!isMobile && <Sidebar isCollapsed={isCollapsed} />}
      
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <Sidebar />
        </DrawerContent>
      </Drawer>

      <Box
        flex={1}
        mr={isMobile ? 0 : isCollapsed ? '80px' : '280px'}
        transition="margin 0.2s"
      >
        <Header onMenuClick={onOpen} />
        <Box p={6}>{children}</Box>
      </Box>
    </Flex>
  );
}
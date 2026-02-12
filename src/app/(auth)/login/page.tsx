

'use client';

import {
  Box,
  Button,
  Container,
  FormControl,
  FormLabel,
  Input,
  Stack,
  Heading,
  Text,
  useToast,
  VStack,
  InputGroup,
  InputRightElement,
  IconButton,
  FormErrorMessage,
  Checkbox,
  HStack,
  Divider,
  Alert,
  AlertIcon,
  Flex,
} from '@chakra-ui/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authAPI } from '@/services/dummyjson';
import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { MOCK_USER } from '@/utils/constants';
import { Eye, EyeOff } from 'lucide-react';
import { ViewIcon, ViewOffIcon } from '@chakra-ui/icons';
export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });
  const [errors, setErrors] = useState({ username: '', password: '' });
  const toast = useToast();
  const router = useRouter();

  const loginMutation = useMutation({
    mutationFn: authAPI.login,
    onSuccess: (data) => {
      console.log('Login Success - Response:', data.data);
      
      // ✅ ذخیره در localStorage
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data));
      
      console.log('Login Success - Token saved:', data.data.token);
      console.log('Login Success - User saved:', data.data);
      
      toast({
        title: 'ورود موفق',
        description: 'به داشبورد خوش آمدید',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      
      // ✅ هدایت به داشبورد
      console.log('Login Success - Redirecting to dashboard...');
      
      // استفاده از setTimeout برای اطمینان از ذخیره شدن داده‌ها
      setTimeout(() => {
        router.push('/dashboard');
      }, 100);
    },
    onError: (error: any) => {
      console.error('Login Error:', error);
      toast({
        title: 'خطا در ورود',
        description: error.response?.data?.message || 'نام کاربری یا رمز عبور اشتباه است',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    },
  });

  const validateForm = () => {
    const newErrors = { username: '', password: '' };
    if (!credentials.username) newErrors.username = 'نام کاربری الزامی است';
    if (!credentials.password) newErrors.password = 'رمز عبور الزامی است';
    else if (credentials.password.length < 6) newErrors.password = 'رمز عبور باید حداقل ۶ کاراکتر باشد';
    
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Login - Submitting credentials:', credentials.username);
      loginMutation.mutate(credentials);
    }
  };

  const fillDemoCredentials = () => {
    setCredentials({
      username: MOCK_USER.username,
      password: MOCK_USER.password,
    });
  };

  return (
    <Box minH="100vh" bg="gray.50">
      <Container maxW="lg" py={12}>
        <VStack spacing={8}>
          <Flex align="center" gap={3}>
            <Box
              w={12}
              h={12}
              bg="blue.600"
              borderRadius="xl"
              display="flex"
              alignItems="center"
              justifyContent="center"
              color="white"
              fontWeight="bold"
              fontSize="2xl"
            >
              G
            </Box>
            <Heading size="xl" color="blue.600">
              گیم‌دش
            </Heading>
          </Flex>

          <Box
            bg="white"
            p={8}
            borderRadius="xl"
            boxShadow="xl"
            border="1px"
            borderColor="gray.100"
            w="full"
          >
            <VStack spacing={6} align="stretch">
              <Stack spacing={2} textAlign="center">
                <Heading size="lg">خوش آمدید</Heading>
                <Text color="gray.600">
                  برای ورود به داشبورد اطلاعات خود را وارد کنید
                </Text>
              </Stack>

              <Alert status="info" borderRadius="lg">
                <AlertIcon />
                <Box flex="1">
                  <Text fontWeight="bold">دمو:</Text>
                  <Text>نام کاربری: emilys</Text>
                  <Text>رمز عبور: emilyspass</Text>
                  <Button
                    size="xs"
                    colorScheme="blue"
                    mt={2}
                    onClick={fillDemoCredentials}
                  >
                    پر کردن خودکار
                  </Button>
                </Box>
              </Alert>

              <form onSubmit={handleSubmit}>
                <VStack spacing={4}>
                  <FormControl isInvalid={!!errors.username}>
                    <FormLabel>نام کاربری</FormLabel>
                    <Input
                      size="lg"
                      placeholder="نام کاربری خود را وارد کنید"
                      value={credentials.username}
                      onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                      bg="gray.50"
                    />
                    <FormErrorMessage>{errors.username}</FormErrorMessage>
                  </FormControl>

                  <FormControl isInvalid={!!errors.password}>
                    <FormLabel>رمز عبور</FormLabel>
                    <InputGroup size="lg">
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="رمز عبور خود را وارد کنید"
                        value={credentials.password}
                        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                        bg="gray.50"
                      />
                      <InputRightElement h="full">
                        <IconButton
                          aria-label={showPassword ? 'پنهان کردن' : 'نمایش'}
                          icon={showPassword ? <ViewOffIcon /> : <ViewIcon />}
                          onClick={() => setShowPassword(!showPassword)}
                          variant="ghost"
                          size="sm"
                        />
                      </InputRightElement>
                    </InputGroup>
                    <FormErrorMessage>{errors.password}</FormErrorMessage>
                  </FormControl>

                  <HStack w="full" justify="space-between">
                    <Checkbox colorScheme="blue">مرا به خاطر بسپار</Checkbox>
                    <Link href="/forgot-password" style={{ color: '#3182CE' }}>
                      رمز عبور را فراموش کرده‌اید؟
                    </Link>
                  </HStack>

                  <Button
                    type="submit"
                    colorScheme="blue"
                    size="lg"
                    w="full"
                    isLoading={loginMutation.isPending}
                    loadingText="در حال ورود..."
                  >
                    ورود
                  </Button>
                </VStack>
              </form>

              <Divider />

              <Text textAlign="center" color="gray.600">
                حساب کاربری ندارید؟{' '}
                <Link href="/register" style={{ color: '#3182CE', fontWeight: 'bold' }}>
                  ثبت نام
                </Link>
              </Text>
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}
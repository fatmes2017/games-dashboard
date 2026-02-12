'use client';

import {
  Box,
  Heading,
  HStack,
  Button,
  Input,
  Select,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Avatar,
  Badge,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Text,
  SimpleGrid,
  Card,
  CardBody,
  Skeleton,
  VStack,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
} from '@chakra-ui/react';
import { useState } from 'react';

import { MoreVertical, Mail, Phone, MapPin, Download } from 'lucide-react';
import { formatNumber } from '@/utils/helpers';
import { useUsersList } from '@/hooks/useUsers';

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const { data: usersPageData, isLoading: usersPageLoading } = useUsersList();
  const usersList = usersPageData?.users || [];

  const filteredUsers = usersList.filter((user: any) =>
    `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const userStats = {
    total: usersList.length,
    male: usersList.filter((u: any) => u.gender === 'male').length,
    female: usersList.filter((u: any) => u.gender === 'female').length,
    avgAge: Math.round(usersList.reduce((acc: number, u: any) => acc + u.age, 0) / usersList.length) || 0,
  };

  return (
    <Box p={6}>
      <VStack spacing={6} align="stretch">
        <HStack justify="space-between">
          <Heading size="lg">مدیریت کاربران</Heading>
          <Button leftIcon={<Download size={18} />} colorScheme="blue" variant="outline">
            خروجی اکسل
          </Button>
        </HStack>

        <SimpleGrid columns={{ base: 1, md: 4 }} spacing={6}>
          <Card>
            <CardBody>
              <Stat>
                <StatLabel>کل کاربران</StatLabel>
                <StatNumber>{formatNumber(userStats.total)}</StatNumber>
                <StatHelpText>نفر</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <Stat>
                <StatLabel>آقایان</StatLabel>
                <StatNumber>{formatNumber(userStats.male)}</StatNumber>
                <StatHelpText>{((userStats.male / userStats.total) * 100 || 0).toFixed(1)}%</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <Stat>
                <StatLabel>بانوان</StatLabel>
                <StatNumber>{formatNumber(userStats.female)}</StatNumber>
                <StatHelpText>{((userStats.female / userStats.total) * 100 || 0).toFixed(1)}%</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <Stat>
                <StatLabel>میانگین سن</StatLabel>
                <StatNumber>{userStats.avgAge}</StatNumber>
                <StatHelpText>سال</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </SimpleGrid>

        <HStack spacing={4}>
          <Input
            placeholder="جستجوی کاربر..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            maxW="400px"
          />
          <Select placeholder="همه نقش‌ها" maxW="200px">
            <option value="admin">مدیر</option>
            <option value="user">کاربر عادی</option>
            <option value="editor">ویرایشگر</option>
          </Select>
        </HStack>

        <Box bg="white" borderRadius="lg" boxShadow="sm" overflow="hidden">
          <Table variant="simple">
            <Thead bg="gray.50">
              <Tr>
                <Th>کاربر</Th>
                <Th>اطلاعات تماس</Th>
                <Th>موقعیت</Th>
                <Th>سن</Th>
                <Th>وضعیت</Th>
                <Th>عملیات</Th>
              </Tr>
            </Thead>
            <Tbody>
              {usersPageLoading ? (
                [...Array(5)].map((_, i) => (
                  <Tr key={i}>
                    <Td><Skeleton height="40px" /></Td>
                    <Td><Skeleton height="40px" /></Td>
                    <Td><Skeleton height="40px" /></Td>
                    <Td><Skeleton height="40px" /></Td>
                    <Td><Skeleton height="40px" /></Td>
                    <Td><Skeleton height="40px" /></Td>
                  </Tr>
                ))
              ) : (
                filteredUsers.map((user: any) => (
                  <Tr key={user.id} _hover={{ bg: 'gray.50' }}>
                    <Td>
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
                          <Text fontSize="sm" color="gray.600">
                            @{user.username}
                          </Text>
                        </Box>
                      </HStack>
                    </Td>
                    <Td>
                      <VStack align="start" spacing={1}>
                        <HStack spacing={2}>
                          <Mail size={14} />
                          <Text fontSize="sm">{user.email}</Text>
                        </HStack>
                        <HStack spacing={2}>
                          <Phone size={14} />
                          <Text fontSize="sm">{user.phone}</Text>
                        </HStack>
                      </VStack>
                    </Td>
                    <Td>
                      <HStack spacing={2}>
                        <MapPin size={14} />
                        <Text fontSize="sm">
                          {user.address?.city}, {user.address?.country}
                        </Text>
                      </HStack>
                    </Td>
                    <Td>
                      <Badge colorScheme="blue">{user.age} سال</Badge>
                    </Td>
                    <Td>
                      <Badge colorScheme="green">فعال</Badge>
                    </Td>
                    <Td>
                      <Menu>
                        <MenuButton
                          as={IconButton}
                          icon={<MoreVertical size={18} />}
                          variant="ghost"
                          size="sm"
                        />
                        <MenuList>
                          <MenuItem
                            onClick={() => {
                              setSelectedUser(user);
                              onOpen();
                            }}
                          >
                            مشاهده جزئیات
                          </MenuItem>
                        </MenuList>
                      </Menu>
                    </Td>
                  </Tr>
                ))
              )}
            </Tbody>
          </Table>
        </Box>
      </VStack>

      <Modal isOpen={isOpen} onClose={onClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <HStack spacing={4}>
              <Avatar
                size="md"
                name={`${selectedUser?.firstName} ${selectedUser?.lastName}`}
                src={selectedUser?.image}
              />
              <Box>
                <Text fontSize="xl">
                  {selectedUser?.firstName} {selectedUser?.lastName}
                </Text>
                <Text color="gray.600" fontSize="sm">
                  {selectedUser?.email}
                </Text>
              </Box>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            {selectedUser && (
              <SimpleGrid columns={2} spacing={4}>
                <Box>
                  <Text fontWeight="bold" color="gray.600">نام کاربری</Text>
                  <Text>{selectedUser.username}</Text>
                </Box>
                <Box>
                  <Text fontWeight="bold" color="gray.600">تلفن</Text>
                  <Text>{selectedUser.phone}</Text>
                </Box>
                <Box>
                  <Text fontWeight="bold" color="gray.600">سن</Text>
                  <Text>{selectedUser.age} سال</Text>
                </Box>
                <Box>
                  <Text fontWeight="bold" color="gray.600">جنسیت</Text>
                  <Text>{selectedUser.gender === 'male' ? 'آقا' : 'خانم'}</Text>
                </Box>
                <Box>
                  <Text fontWeight="bold" color="gray.600">آدرس</Text>
                  <Text>{selectedUser.address?.address}</Text>
                </Box>
                <Box>
                  <Text fontWeight="bold" color="gray.600">شرکت</Text>
                  <Text>{selectedUser.company?.name}</Text>
                </Box>
              </SimpleGrid>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  );
}
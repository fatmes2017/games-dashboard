'use client';

import { useParams } from 'next/navigation';
import {
  Box,
  Container,
  Heading,
  Text,
  Image,
  Grid,
  Badge,
  Flex,
  Stack,
  List,
  ListItem,
  ListIcon,
  Divider,
  Skeleton,
  VStack,
  HStack,
  Icon,
  Button,
} from '@chakra-ui/react';
import { useGameDetails, useGameScreenshots } from '@/hooks/useGames';
import { Calendar, Star, Monitor, Users, Globe, Download, Award } from 'lucide-react';
import { formatDate } from '@/utils/helpers';
import Link from 'next/link';

export default function GameDetailPage() {
  const { id } = useParams();
  const gameId = parseInt(id as string);

  const { data: game, isLoading: gameLoading } = useGameDetails(gameId);
  const { data: screenshots } = useGameScreenshots(gameId);

  if (gameLoading) {
    return (
      <Container maxW="container.xl" py={8}>
        <VStack spacing={8}>
          <Skeleton height="400px" width="100%" />
          <Skeleton height="200px" width="100%" />
          <Skeleton height="300px" width="100%" />
        </VStack>
      </Container>
    );
  }

  if (!game) {
    return (
      <Container maxW="container.xl" py={8}>
        <VStack spacing={4}>
          <Heading size="xl">بازی یافت نشد</Heading>
          <Text color="gray.600">متأسفانه بازی مورد نظر شما وجود ندارد.</Text>
          <Button as={Link} href="/games" colorScheme="blue" mt={4}>
            بازگشت به لیست بازی‌ها
          </Button>
        </VStack>
      </Container>
    );
  }

  // ✅ استفاده از background_image به جای background_image_additional
  const backgroundImage = game.background_image_additional || game.background_image;

  return (
    <Box>
      {/* Hero Section */}
      <Box
        h={{ base: '300px', md: '400px', lg: '500px' }}
        bgImage={`url(${backgroundImage})`}
        bgSize="cover"
        bgPosition="center"
        position="relative"
        _before={{
          content: '""',
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          bg: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.2) 100%)',
        }}
      >
        <Container maxW="container.xl" h="full" position="relative" zIndex={1}>
          <Flex h="full" align="flex-end" pb={{ base: 8, md: 12 }}>
            <Stack color="white" spacing={4} maxW="800px">
              <Heading 
                size={{ base: '2xl', md: '3xl', lg: '4xl' }} 
                fontWeight="bold"
                textShadow="2px 2px 4px rgba(0,0,0,0.5)"
              >
                {game.name}
              </Heading>
              
              <HStack spacing={4} wrap="wrap">
                {game.genres?.slice(0, 4).map((genre) => (
                  <Badge 
                    key={genre.id} 
                    colorScheme="blue" 
                    p={2} 
                    px={4}
                    fontSize={{ base: 'sm', md: 'md' }}
                    borderRadius="full"
                    textShadow="none"
                  >
                    {genre.name}
                  </Badge>
                ))}
              </HStack>

              <HStack spacing={6} wrap="wrap">
                {game.metacritic > 0 && (
                  <HStack spacing={2}>
                    <Award size={24} />
                    <Text fontSize="lg" fontWeight="bold">
                      امتیاز متاکریتیک: {game.metacritic}
                    </Text>
                  </HStack>
                )}
                {game.rating > 0 && (
                  <HStack spacing={2}>
                    <Star size={24} fill="gold" color="gold" />
                    <Text fontSize="lg" fontWeight="bold">
                      {game.rating.toFixed(1)} / 5
                    </Text>
                  </HStack>
                )}
              </HStack>
            </Stack>
          </Flex>
        </Container>
      </Box>

      {/* Content Section */}
      <Container maxW="container.xl" py={{ base: 6, md: 8, lg: 10 }}>
        <Grid 
          templateColumns={{ base: '1fr', lg: '2fr 1fr' }} 
          gap={{ base: 6, lg: 8 }}
        >
          {/* Main Content */}
          <Stack spacing={8}>
            {/* About */}
            <Box 
              bg="white" 
              p={{ base: 4, md: 6 }} 
              borderRadius="xl" 
              boxShadow="sm"
            >
              <Heading size="lg" mb={4} color="gray.800">
                درباره بازی
              </Heading>
              <Text 
                dangerouslySetInnerHTML={{ __html: game.description }} 
                color="gray.700"
                lineHeight="taller"
                fontSize={{ base: 'md', md: 'lg' }}
              />
            </Box>

            {/* Screenshots */}
            {screenshots && screenshots.length > 0 && (
              <Box 
                bg="white" 
                p={{ base: 4, md: 6 }} 
                borderRadius="xl" 
                boxShadow="sm"
              >
                <Heading size="lg" mb={6} color="gray.800">
                  تصاویر بازی
                </Heading>
                <Grid 
                  templateColumns="repeat(auto-fill, minmax(300px, 1fr))" 
                  gap={4}
                >
                  {screenshots.slice(0, 6).map((shot, index) => (
                    <Box
                      key={shot.id || index}
                      borderRadius="lg"
                      overflow="hidden"
                      boxShadow="md"
                      transition="transform 0.3s"
                      _hover={{ transform: 'scale(1.02)' }}
                    >
                      <Image
                        src={shot.image}
                        alt={`${game.name} screenshot ${index + 1}`}
                        objectFit="cover"
                        h="200px"
                        w="100%"
                        loading="lazy"
                      />
                    </Box>
                  ))}
                </Grid>
              </Box>
            )}
          </Stack>

          {/* Sidebar */}
          <Stack spacing={6}>
            {/* Info Card */}
            <Box 
              bg="white" 
              p={{ base: 4, md: 6 }} 
              borderRadius="xl" 
              boxShadow="sm"
              position="sticky"
              top="100px"
            >
              <VStack spacing={6} align="stretch">
                <Heading size="md" color="gray.800">
                  اطلاعات بازی
                </Heading>

                <Divider />

                <List spacing={4}>
                  {/* Release Date */}
                  <ListItem>
                    <HStack spacing={3} align="flex-start">
                      <ListIcon as={Calendar} color="blue.500" boxSize={5} />
                      <Box>
                        <Text fontWeight="bold" color="gray.700" fontSize="sm">
                          تاریخ انتشار
                        </Text>
                        <Text color="gray.600">
                          {formatDate(game.released)}
                        </Text>
                      </Box>
                    </HStack>
                  </ListItem>

                  {/* Platforms */}
                  {game.platforms && game.platforms.length > 0 && (
                    <ListItem>
                      <HStack spacing={3} align="flex-start">
                        <ListIcon as={Monitor} color="blue.500" boxSize={5} />
                        <Box>
                          <Text fontWeight="bold" color="gray.700" fontSize="sm">
                            پلتفرم‌ها
                          </Text>
                          <Text color="gray.600">
                            {game.platforms
                              .slice(0, 5)
                              .map((p) => p.platform.name)
                              .join('، ')}
                            {game.platforms.length > 5 && ' و ...'}
                          </Text>
                        </Box>
                      </HStack>
                    </ListItem>
                  )}

                  {/* Developers */}
                  {game.developers && game.developers.length > 0 && (
                    <ListItem>
                      <HStack spacing={3} align="flex-start">
                        <ListIcon as={Users} color="blue.500" boxSize={5} />
                        <Box>
                          <Text fontWeight="bold" color="gray.700" fontSize="sm">
                            توسعه‌دهنده
                          </Text>
                          <Text color="gray.600">
                            {game.developers.map((d) => d.name).join('، ')}
                          </Text>
                        </Box>
                      </HStack>
                    </ListItem>
                  )}

                  {/* Publishers */}
                  {game.publishers && game.publishers.length > 0 && (
                    <ListItem>
                      <HStack spacing={3} align="flex-start">
                        <ListIcon as={Globe} color="blue.500" boxSize={5} />
                        <Box>
                          <Text fontWeight="bold" color="gray.700" fontSize="sm">
                            ناشر
                          </Text>
                          <Text color="gray.600">
                            {game.publishers.map((p) => p.name).join('، ')}
                          </Text>
                        </Box>
                      </HStack>
                    </ListItem>
                  )}

                  {/* ESRB Rating */}
                  {game.esrb_rating && (
                    <ListItem>
                      <HStack spacing={3} align="flex-start">
                        <ListIcon as={Award} color="blue.500" boxSize={5} />
                        <Box>
                          <Text fontWeight="bold" color="gray.700" fontSize="sm">
                            رده‌بندی سنی
                          </Text>
                          <Text color="gray.600">
                            {game.esrb_rating.name}
                          </Text>
                        </Box>
                      </HStack>
                    </ListItem>
                  )}
                </List>

                {/* Website Button */}
                {game.website && (
                  <Button
                    as="a"
                    href={game.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    colorScheme="blue"
                    size="lg"
                    leftIcon={<Globe size={18} />}
                    mt={4}
                    borderRadius="full"
                    _hover={{
                      transform: 'translateY(-2px)',
                      boxShadow: 'lg',
                    }}
                  >
                    وبسایت رسمی
                  </Button>
                )}

                {/* Download Button */}
                <Button
                  as={Link}
                  href={`https://rawg.io/games/${game.slug}`}
                  target="_blank"
                  variant="outline"
                  colorScheme="green"
                  size="lg"
                  leftIcon={<Download size={18} />}
                  borderRadius="full"
                  _hover={{
                    transform: 'translateY(-2px)',
                    boxShadow: 'lg',
                  }}
                >
                  اطلاعات بیشتر در RAWG
                </Button>
              </VStack>
            </Box>
          </Stack>
        </Grid>
      </Container>
    </Box>
  );
}
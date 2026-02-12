'use client';

import { useState } from 'react';
import {
  Box,
  Grid,
  Heading,
  Text,
  useDisclosure,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  Button,
  HStack,
  VStack,
} from '@chakra-ui/react';
import { useGamesList, useGenresList } from '@/hooks/useGames';
import GameCard from '@/components/games/GameCard';
import GameFilters from '@/components/games/GameFilters';
import GameSkeleton from '@/components/games/GameSkeleton';
import { Filter } from 'lucide-react';
import { GameFilters as Filters } from '@/types';

export default function GamesPage() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [gameFilters, setGameFilters] = useState<Filters>({
    search: '',
    platforms: [],
    genres: [],
    metacritic: [0, 100],
    ordering: '-metacritic',
    page_size: 20,
  });

  const { data: gamesData, isLoading: gamesLoading } = useGamesList(gameFilters);
  const { data: genresList } = useGenresList();

  const games = gamesData?.results || [];

  return (
    <Box p={6}>
      <VStack spacing={6} align="stretch">
        <HStack justify="space-between">
          <Box>
            <Heading size="lg">بازی‌ها</Heading>
            <Text color="gray.500">کتابخانه بازی‌های ویدیویی</Text>
          </Box>
          <Button
            leftIcon={<Filter size={18} />}
            onClick={onOpen}
            display={{ base: 'flex', lg: 'none' }}
          >
            فیلترها
          </Button>
        </HStack>

        <Grid templateColumns={{ base: '1fr', lg: '300px 1fr' }} gap={6}>
          <Box display={{ base: 'none', lg: 'block' }}>
            <GameFilters
              filters={gameFilters}
              onFilterChange={setGameFilters}
              genres={genresList}
            />
          </Box>

          <Box>
            {gamesLoading ? (
              <GameSkeleton />
            ) : games.length > 0 ? (
              <Grid templateColumns="repeat(auto-fill, minmax(200px, 1fr))" gap={6}>
                {games.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </Grid>
            ) : (
              <Box textAlign="center" py={10}>
                <Text color="gray.500">بازی‌ای یافت نشد</Text>
              </Box>
            )}
          </Box>
        </Grid>
      </VStack>

      <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="full">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>فیلترها</DrawerHeader>
          <DrawerBody>
            <GameFilters
              filters={gameFilters}
              onFilterChange={setGameFilters}
              genres={genresList}
            />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}
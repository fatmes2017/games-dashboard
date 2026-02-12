'use client';

import { Game } from '@/types';
import {
  Card,
  CardBody,
  Image,
  Heading,
  Text,
  Badge,
  HStack,
  VStack,
  Box,
  Icon,
  Tooltip,
} from '@chakra-ui/react';
import { Star, Calendar, Monitor } from 'lucide-react';
import Link from 'next/link';
import { formatDate } from '@/utils/helpers';

interface GameCardProps {
  game: Game;
}

export default function GameCard({ game }: GameCardProps) {
  const getMetacriticColor = (score: number) => {
    if (score >= 75) return 'green';
    if (score >= 50) return 'yellow';
    return 'red';
  };

  return (
    <Link href={`/games/${game.id}`}>
      <Card
        overflow="hidden"
        cursor="pointer"
        transition="all 0.3s"
        _hover={{
          transform: 'translateY(-4px)',
          boxShadow: 'xl',
        }}
        height="100%"
      >
        <Box position="relative" height="200px" overflow="hidden">
          <Image
            src={game.background_image || '/images/placeholder-game.jpg'}
            alt={game.name}
            objectFit="cover"
            width="100%"
            height="100%"
            transition="transform 0.3s"
            _hover={{ transform: 'scale(1.05)' }}
          />
          {game.metacritic > 0 && (
            <Badge
              position="absolute"
              top={4}
              right={4}
              colorScheme={getMetacriticColor(game.metacritic)}
              fontSize="sm"
              px={3}
              py={1}
              borderRadius="full"
              boxShadow="md"
            >
              {game.metacritic}
            </Badge>
          )}
        </Box>

        <CardBody>
          <VStack align="stretch" spacing={3}>
            <Heading size="md" noOfLines={1}>
              {game.name}
            </Heading>

            <HStack spacing={2} flexWrap="wrap">
              {game.genres?.slice(0, 2).map((genre) => (
                <Badge key={genre.id} colorScheme="blue" variant="subtle">
                  {genre.name}
                </Badge>
              ))}
            </HStack>

            <HStack justify="space-between">
              <HStack spacing={1} color="yellow.500">
                <Icon as={Star} boxSize={4} />
                <Text fontWeight="bold">{game.rating.toFixed(1)}</Text>
              </HStack>

              {game.released && (
                <HStack spacing={1} color="gray.600">
                  <Icon as={Calendar} boxSize={4} />
                  <Text fontSize="sm">{formatDate(game.released)}</Text>
                </HStack>
              )}
            </HStack>

            <HStack spacing={2}>
              {game.platforms?.slice(0, 3).map(({ platform }) => (
                <Tooltip key={platform.id} label={platform.name} placement="top">
                  <Box
                    bg="gray.100"
                    p={1.5}
                    borderRadius="md"
                    fontSize="xs"
                  >
                    <Icon as={Monitor} boxSize={3} />
                  </Box>
                </Tooltip>
              ))}
            </HStack>
          </VStack>
        </CardBody>
      </Card>
    </Link>
  );
}
'use client';

import {
  Box,
  VStack,
  Heading,
  Input,
  InputGroup,
  InputLeftElement,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Checkbox,
  CheckboxGroup,
  RangeSlider,
  RangeSliderTrack,
  RangeSliderFilledTrack,
  RangeSliderThumb,
  Select,
  Button,
  HStack,
  Text,
  Badge,
} from '@chakra-ui/react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { GameFilters as Filters } from '@/types';
import AdvancedSelect from '@/components/advanced-select';
import { PLATFORMS, GAME_ORDERING_OPTIONS } from '@/utils/constants';
import { useState } from 'react';

interface GameFiltersProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  genres?: { id: number; name: string }[];
}

export default function GameFilters({
  filters,
  onFilterChange,
  genres = [],
}: GameFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const clearAllFilters = () => {
    onFilterChange({
      search: '',
      platforms: [],
      genres: [],
      metacritic: [0, 100],
      ordering: '-metacritic',
    });
  };

  const activeFiltersCount = [
    filters.search,
    ...filters.platforms,
    ...filters.genres,
  ].filter(Boolean).length;

  return (
    <Box bg="white" borderRadius="xl" p={4} boxShadow="sm">
      <VStack spacing={4} align="stretch">
        <HStack justify="space-between">
          <HStack>
            <SlidersHorizontal size={20} />
            <Heading size="md">فیلترها</Heading>
          </HStack>
          {activeFiltersCount > 0 && (
            <HStack>
              <Badge colorScheme="blue">{activeFiltersCount}</Badge>
              <Button
                size="xs"
                variant="ghost"
                colorScheme="red"
                onClick={clearAllFilters}
                leftIcon={<X size={14} />}
              >
                پاک کردن همه
              </Button>
            </HStack>
          )}
        </HStack>

        <InputGroup>
          <InputLeftElement pointerEvents="none">
            <Search size={18} color="gray.400" />
          </InputLeftElement>
          <Input
            placeholder="جستجوی بازی..."
            value={filters.search}
            onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
            borderRadius="lg"
          />
        </InputGroup>

        <Box>
          <Text fontSize="sm" fontWeight="medium" mb={2} color="gray.700">
            مرتب‌سازی
          </Text>
          <Select
            value={filters.ordering}
            onChange={(e) => onFilterChange({ ...filters, ordering: e.target.value })}
            borderRadius="lg"
          >
            {GAME_ORDERING_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Box>

        <Accordion allowToggle defaultIndex={[0, 1, 2]}>
          <AccordionItem border="none">
            <AccordionButton px={0}>
              <Box flex="1" textAlign="right" fontWeight="medium">
                پلتفرم‌ها
              </Box>
              <AccordionIcon />
            </AccordionButton>
            <AccordionPanel pb={4} px={0}>
              <CheckboxGroup
                value={filters.platforms}
                onChange={(values) => onFilterChange({ ...filters, platforms: values as string[] })}
              >
                <VStack align="start" spacing={2}>
                  {PLATFORMS.slice(0, isExpanded ? undefined : 5).map((platform) => (
                    <Checkbox key={platform.id} value={platform.id.toString()}>
                      <HStack spacing={2}>
                        <Text>{platform.icon}</Text>
                        <Text>{platform.name}</Text>
                      </HStack>
                    </Checkbox>
                  ))}
                  {PLATFORMS.length > 5 && (
                    <Button
                      size="xs"
                      variant="link"
                      colorScheme="blue"
                      onClick={() => setIsExpanded(!isExpanded)}
                    >
                      {isExpanded ? 'نمایش کمتر' : `+${PLATFORMS.length - 5} پلتفرم دیگر`}
                    </Button>
                  )}
                </VStack>
              </CheckboxGroup>
            </AccordionPanel>
          </AccordionItem>

          {genres.length > 0 && (
            <AccordionItem border="none">
              <AccordionButton px={0}>
                <Box flex="1" textAlign="right" fontWeight="medium">
                  ژانرها
                </Box>
                <AccordionIcon />
              </AccordionButton>
              <AccordionPanel pb={4} px={0}>
                <AdvancedSelect
                  options={genres.map((g) => ({ value: g.id.toString(), label: g.name }))}
                  value={filters.genres}
                  onChange={(values) => onFilterChange({ ...filters, genres: values })}
                  placeholder="انتخاب ژانر..."
                  multiSelect={true}
                  searchable={true}
                  virtualized={true}
                  maxHeight={200}
                />
              </AccordionPanel>
            </AccordionItem>
          )}

          <AccordionItem border="none">
            <AccordionButton px={0}>
              <Box flex="1" textAlign="right" fontWeight="medium">
                امتیاز متاکریتیک
              </Box>
              <AccordionIcon />
            </AccordionButton>
            <AccordionPanel pb={4} px={0}>
              <VStack spacing={4}>
                <RangeSlider
                  defaultValue={[0, 100]}
                  min={0}
                  max={100}
                  step={5}
                  value={filters.metacritic}
                  onChange={(val) => onFilterChange({ ...filters, metacritic: val as [number, number] })}
                >
                  <RangeSliderTrack bg="gray.200">
                    <RangeSliderFilledTrack bg="blue.500" />
                  </RangeSliderTrack>
                  <RangeSliderThumb index={0} boxSize={5} />
                  <RangeSliderThumb index={1} boxSize={5} />
                </RangeSlider>
                <HStack justify="space-between" w="full">
                  <Text fontSize="sm" color="gray.600">
                    از {filters.metacritic[0]}
                  </Text>
                  <Text fontSize="sm" color="gray.600">
                    تا {filters.metacritic[1]}
                  </Text>
                </HStack>
              </VStack>
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
      </VStack>
    </Box>
  );
}
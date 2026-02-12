'use client';

import { Fragment, useState, useMemo, useRef, useEffect } from 'react';
import { Listbox, Transition } from '@headlessui/react';
import { Check, ChevronDown, Search, X } from 'lucide-react';

// ✅ اصلاح مسیرهای import برای react-virtualized
import { List, ListRowProps } from 'react-virtualized/dist/es/List';
import AutoSizer from 'react-virtualized/dist/es/AutoSizer';
import 'react-virtualized/styles.css';

import { cn } from '@/utils/helpers';

export interface Option {
  value: string;
  label: string;
  group?: string;
}

export interface GroupOption {
  label: string;
  options: Option[];
}

interface AdvancedSelectProps {
  options: Option[] | GroupOption[];
  value?: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  searchable?: boolean;
  multiSelect?: boolean;
  grouped?: boolean;
  virtualized?: boolean;
  showSelectAll?: boolean;
  maxHeight?: number;
  className?: string;
  disabled?: boolean;
}

export default function AdvancedSelect({
  options,
  value = [],
  onChange,
  placeholder = 'انتخاب کنید...',
  searchable = true,
  multiSelect = true,
  grouped = false,
  virtualized = false,
  showSelectAll = true,
  maxHeight = 300,
  className = '',
  disabled = false,
}: AdvancedSelectProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<List>(null);

  const flatOptions = useMemo(() => {
    if (grouped) {
      return (options as GroupOption[]).flatMap(group =>
        group.options.map(opt => ({ ...opt, group: group.label }))
      );
    }
    return options as Option[];
  }, [options, grouped]);

  const filteredOptions = useMemo(() => {
    if (!query) return flatOptions;
    return flatOptions.filter(opt =>
      opt.label.toLowerCase().includes(query.toLowerCase())
    );
  }, [flatOptions, query]);

  const groupedFilteredOptions = useMemo(() => {
    if (!grouped) return { '': filteredOptions };
    return filteredOptions.reduce<Record<string, Option[]>>((acc, opt) => {
      const group = opt.group || 'سایر';
      if (!acc[group]) acc[group] = [];
      acc[group].push(opt);
      return acc;
    }, {});
  }, [filteredOptions, grouped]);

  const handleSelectAll = () => {
    if (value.length === filteredOptions.length) {
      onChange([]);
    } else {
      onChange(filteredOptions.map(opt => opt.value));
    }
  };

  const handleToggle = (selectedValues: string | string[]) => {
    if (!multiSelect) {
      onChange([selectedValues as string]);
      setIsOpen(false);
      return;
    }
    onChange(selectedValues as string[]);
  };

  const selectedLabels = useMemo(() => {
    if (value.length === 0) return '';
    if (value.length === 1) {
      return flatOptions.find(opt => opt.value === value[0])?.label || '';
    }
    return `${value.length} انتخاب شده`;
  }, [value, flatOptions]);

  const rowRenderer = ({ key, index, style }: ListRowProps) => {
    const option = filteredOptions[index];
    if (!option) return null;

    return (
      <div key={key} style={style}>
        <Listbox.Option
          value={option.value}
          className={({ active }) =>
            cn(
              'relative cursor-pointer select-none py-2 pl-10 pr-4',
              active ? 'bg-blue-50 text-blue-900' : 'text-gray-900'
            )
          }
        >
          {({ selected }) => (
            <>
              <span className={cn('block truncate', selected && 'font-medium')}>
                {option.label}
              </span>
              {selected && (
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </span>
              )}
            </>
          )}
        </Listbox.Option>
      </div>
    );
  };

  useEffect(() => {
    if (isOpen && virtualized && listRef.current) {
      listRef.current.recomputeRowHeights?.();
    }
  }, [filteredOptions.length, isOpen, virtualized]);

  // اگر virtualized فعال نباشد یا تعداد گزینه‌ها کم باشد، از حالت عادی استفاده کن
  const shouldVirtualize = virtualized && filteredOptions.length > 50;

  return (
    <div className={cn('relative w-full', className)}>
      <Listbox
        value={value}
        onChange={handleToggle}
        multiple={multiSelect}
        disabled={disabled}
      >
        <div className="relative mt-1">
          <Listbox.Button className="relative w-full cursor-default rounded-lg bg-white py-2.5 pl-3 pr-10 text-right border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-100 disabled:cursor-not-allowed">
            <span className="block truncate">
              {value.length > 0 ? selectedLabels : placeholder}
            </span>
            {multiSelect && value.length > 0 && (
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {value.length}
                </span>
              </span>
            )}
            <span className="absolute inset-y-0 right-0 flex items-center pr-2">
              <ChevronDown className="w-5 h-5 text-gray-400" aria-hidden="true" />
            </span>
          </Listbox.Button>

          <Transition
            as={Fragment}
            show={isOpen}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
            afterEnter={() => {
              if (searchable) {
                setTimeout(() => searchInputRef.current?.focus(), 0);
              }
            }}
          >
            <Listbox.Options 
              static
              className="absolute z-50 w-full py-1 mt-1 overflow-hidden text-base bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm"
              style={{ maxHeight: `${maxHeight}px` }}
            >
              {/* Search Input */}
              {searchable && (
                <div className="sticky top-0 z-10 p-2 bg-white border-b">
                  <div className="relative">
                    <input
                      ref={searchInputRef}
                      type="text"
                      className="w-full py-2 pl-8 pr-3 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="جستجو..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                    />
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" aria-hidden="true" />
                    {query && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setQuery('');
                        }}
                        className="absolute right-2 top-2.5 text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Select All / None */}
              {multiSelect && showSelectAll && filteredOptions.length > 0 && (
                <div className="px-4 py-2 border-b border-gray-200">
                  <button
                    onClick={handleSelectAll}
                    className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-800"
                  >
                    {value.length === filteredOptions.length ? 'لغو انتخاب همه' : 'انتخاب همه'}
                  </button>
                </div>
              )}

              {/* Options */}
              {filteredOptions.length === 0 ? (
                <div className="px-4 py-6 text-sm text-center text-gray-500">
                  نتیجه‌ای یافت نشد
                </div>
              ) : (
                <div style={{ height: shouldVirtualize ? Math.min(maxHeight - 100, filteredOptions.length * 35) : 'auto' }}>
                  {shouldVirtualize ? (
                    <AutoSizer disableHeight>
                      {({ width }) => (
                        <List
                          ref={listRef}
                          width={width || 300}
                          height={Math.min(maxHeight - 100, filteredOptions.length * 35)}
                          rowCount={filteredOptions.length}
                          rowHeight={35}
                          rowRenderer={rowRenderer}
                          overscanRowCount={5}
                        />
                      )}
                    </AutoSizer>
                  ) : (
                    <div className="overflow-auto max-h-60">
                      {filteredOptions.map((option) => (
                        <Listbox.Option
                          key={option.value}
                          value={option.value}
                          className={({ active }) =>
                            cn(
                              'relative cursor-pointer select-none py-2 pl-10 pr-4',
                              active ? 'bg-blue-50 text-blue-900' : 'text-gray-900'
                            )
                          }
                        >
                          {({ selected }) => (
                            <>
                              <span className={cn('block truncate', selected && 'font-medium')}>
                                {option.label}
                              </span>
                              {selected && (
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
                                  <Check className="w-5 h-5" aria-hidden="true" />
                                </span>
                              )}
                            </>
                          )}
                        </Listbox.Option>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
    </div>
  );
}
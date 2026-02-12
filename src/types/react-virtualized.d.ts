declare module 'react-virtualized/dist/es/List' {
  import * as React from 'react';

  export interface ListRowProps {
    key: string;
    index: number;
    style: React.CSSProperties;
    isScrolling?: boolean;
    isVisible?: boolean;
    parent?: any;
  }

  export type ListRowRenderer = (props: ListRowProps) => React.ReactNode;

  export interface ListProps {
    width: number;
    height: number;
    rowCount: number;
    rowHeight: number | ((params: { index: number }) => number);
    rowRenderer: ListRowRenderer;
    overscanRowCount?: number;
    className?: string;
    style?: React.CSSProperties;
    ref?: React.Ref<List>;
    scrollToIndex?: number;
    scrollToAlignment?: 'auto' | 'start' | 'center' | 'end';
    onScroll?: (params: {
      clientHeight: number;
      clientWidth: number;
      scrollHeight: number;
      scrollLeft: number;
      scrollTop: number;
      scrollWidth: number;
    }) => void;
  }

  export class List extends React.Component<ListProps> {
    recomputeRowHeights(index?: number): void;
  }
}

declare module 'react-virtualized/dist/es/AutoSizer' {
  import * as React from 'react';

  export interface AutoSizerProps {
    children: (size: { width: number; height: number }) => React.ReactNode;
    disableHeight?: boolean;
    disableWidth?: boolean;
    className?: string;
    style?: React.CSSProperties;
    onResize?: (size: { width: number; height: number }) => void;
  }

  const AutoSizer: React.ComponentClass<AutoSizerProps>;
  export default AutoSizer;
}

declare module 'react-virtualized/styles.css' {
  const styles: string;
  export default styles;
}
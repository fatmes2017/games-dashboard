declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

declare module '*.scss' {
  const content: { [className: string]: string };
  export default content;
}

declare module '*.sass' {
  const content: { [className: string]: string };
  export default content;
}

declare module 'react-virtualized' {
  export interface ListRowProps {
    key: string;
    index: number;
    style: React.CSSProperties;
  }
  
  export type ListRowRenderer = (props: ListRowProps) => React.ReactNode;
}
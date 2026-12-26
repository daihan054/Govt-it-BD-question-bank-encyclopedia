import { createContext, useContext, type ReactNode } from 'react';
import { Text, type TextProps } from 'react-native';
import { cn } from './cn';

export type TxtProps = TextProps & {
  className?: string;
  size?: string;
  tone?: string;
  b?: boolean;
  semi?: boolean;
};

export function Txt({ className, size = 'text-[1rem]', tone = 'text-ink', b, semi, ...rest }: TxtProps) {
  return (
    <Text
      className={cn('shrink font-bn leading-[1.55]', size, tone, b && 'font-bold', semi && 'font-semibold', className)}
      {...rest}
    />
  );
}

export function B({ children, className }: { children: ReactNode; className?: string }) {
  return <Text className={cn('font-bold', className)}>{children}</Text>;
}

export function Heading({ level = 1, children, className, ...rest }: TxtProps & { level?: 1 | 2 }) {
  return (
    <Txt b role="heading" aria-level={level} size={level === 1 ? 'text-[1.35rem]' : 'text-[1.1rem]'}
      className={cn(level === 1 && 'mb-[6px]', className)} {...rest}>
      {children}
    </Txt>
  );
}

export function Muted({ className, ...rest }: TxtProps) {
  return <Txt size="text-[0.9rem]" tone="text-mut" className={className} {...rest} />;
}

const RowContext = createContext(false);
export const RowProvider = RowContext.Provider;
export const useInRow = () => useContext(RowContext);

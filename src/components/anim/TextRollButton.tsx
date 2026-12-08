import { ReactNode } from 'react';

export type TextRollVariant = 'dark' | 'light' | 'gray';

interface TextRollButtonProps {
  children: string;
  variant?: TextRollVariant;
  href?: string;
  onClick?: () => void;
  className?: string;
  icon?: ReactNode;
  ariaLabel?: string;
  type?: 'button' | 'submit' | 'reset';
}

const VARIANT_CLASSES: Record<TextRollVariant, string> = {
  dark: 'bg-[var(--ink)] text-[var(--white)]',
  light: 'bg-[var(--white)] text-[var(--ink)]',
  gray: 'bg-[#e0e0e0] text-[var(--ink)]',
};

export function TextRollButton({
  children,
  variant = 'dark',
  href,
  onClick,
  className = '',
  icon,
  ariaLabel,
  type = 'button',
}: TextRollButtonProps) {
  const baseClass = `group relative inline-flex items-center justify-between gap-[16px] overflow-hidden rounded-[5px] px-[20px] py-[14px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-300 ${VARIANT_CLASSES[variant]} ${className}`;

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 origin-bottom scale-y-0 bg-[var(--accent)] transition-transform duration-400 ease-[var(--ease-expo-out)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
      />
      <span className="relative z-10 inline-flex flex-col overflow-hidden leading-[1.1]">
        <span className="block transition-transform duration-400 ease-[var(--ease-expo-out)] group-hover:-translate-y-full group-focus-visible:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-full text-[var(--ink)] transition-transform duration-400 ease-[var(--ease-expo-out)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
        >
          {children}
        </span>
      </span>
      {icon ? (
        <span className="relative z-10 inline-flex shrink-0 items-center transition-colors duration-300 group-hover:text-[var(--ink)] group-focus-visible:text-[var(--ink)]">
          {icon}
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <a href={href} aria-label={ariaLabel} className={baseClass}>
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={baseClass}
    >
      {innerContent}
    </button>
  );
}

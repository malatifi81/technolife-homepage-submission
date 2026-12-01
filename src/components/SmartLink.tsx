import type { ReactNode } from 'react';

interface Props {
  href: string;
  className?: string;
  children: ReactNode;
  label?: string;
  /** عضو ریل با roving tabindex */
  railItem?: boolean;
}

/**
 * لینک امن. آدرس https در تب جدید با noopener/noreferrer باز می‌شود؛ tel:/mailto: همان‌جا باز می‌شوند؛
 * اگر آدرس معتبر نباشد، عنصر غیرتعاملی رندر می‌شود (نه لینک مرده).
 */
export default function SmartLink({ href, className, children, label, railItem }: Props) {
  const mark = railItem ? { 'data-rail-item': '' } : {};
  if (!href) {
    return (
      <span className={className} {...mark}>
        {children}
      </span>
    );
  }
  const external = href.startsWith('https://');
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      {...mark}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

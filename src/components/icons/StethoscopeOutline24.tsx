import type { SVGProps } from "react";

export type StethoscopeOutline24Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function StethoscopeOutline24({ strokeWidth = 2, ...props }: StethoscopeOutline24Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" {...props}><path d="M9 16V17.25C9 20.4256 11.5744 23 14.75 23H15C17.8692 23 20.2253 20.8029 20.4776 17.9994" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><path d="M12 3H14.8344C15.4473 3 15.916 3.5463 15.8228 4.15206L14.7603 11.0582C14.3229 13.9013 11.8765 16 8.99998 16V16C6.12342 16 3.67709 13.9012 3.2397 11.0581L2.17724 4.15205C2.08404 3.5463 2.55272 3 3.16561 3H6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><path d="M20.5 18C21.8807 18 23 16.8807 23 15.5C23 14.1193 21.8807 13 20.5 13C19.1193 13 18 14.1193 18 15.5C18 16.8807 19.1193 18 20.5 18Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><path d="M6 2V4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><path d="M12 2V4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/></svg>
  );
}

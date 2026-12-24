import type { SVGProps } from "react";

export type ClipboardDocumentOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function ClipboardDocumentOutline18({ strokeWidth = 1.5, ...props }: ClipboardDocumentOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><path d="m10.75,6.25v-2c0-.8284-.6716-1.5-1.5-1.5h-1" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><path d="m4.25,2.75h-1c-.8284,0-1.5.6716-1.5,1.5v7.5c0,.8284.6716,1.5,1.5,1.5h3.75" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><rect x="4.5" y="1.75" width="3.5" height="2" rx=".5" ry=".5" fill="currentColor"/><rect x="7.25" y="6.25" width="9" height="10" rx="1.5" ry="1.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><line x1="10.25" y1="9.75" x2="13.25" y2="9.75" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><line x1="10.25" y1="12.75" x2="13.25" y2="12.75" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/></svg>
  );
}

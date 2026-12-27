/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ToolLogoKey = 'excel' | 'sql' | 'powerbi' | 'python';

interface ToolLogoProps {
  tool: ToolLogoKey;
  size?: number;
  className?: string;
}

export function ToolLogo({ tool, size = 48, className }: ToolLogoProps) {
  if (tool === 'excel') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect x="20" y="6" width="38" height="52" rx="4" fill="#107C41" />
        <path d="M20 10C20 7.79086 21.7909 6 24 6H40V20H20V10Z" fill="#21A366" />
        <rect x="40" y="6" width="18" height="14" rx="2" fill="#33C481" />
        <rect x="20" y="20" width="20" height="14" fill="#107C41" />
        <rect x="40" y="20" width="18" height="14" fill="#21A366" />
        <rect x="20" y="34" width="20" height="12" fill="#185C37" />
        <rect x="40" y="34" width="18" height="12" fill="#107C41" />
        <path d="M20 46H40V58H24C21.7909 58 20 56.2091 20 54V46Z" fill="#0E522E" />
        <path d="M40 46H58V54C58 56.2091 56.2091 58 54 58H40V46Z" fill="#185C37" />
        <rect x="6" y="16" width="30" height="32" rx="4" fill="#107C41" />
        <rect x="6" y="16" width="30" height="32" rx="4" fill="url(#excelTileGrad)" />
        <path
          d="M15.1 23H19.4L21.3 28.4L23.3 23H27.4L23.5 31.8L27.7 41H23.4L21.2 35.1L18.9 41H14.7L19 31.8L15.1 23Z"
          fill="#FFFFFF"
        />
        <defs>
          <linearGradient id="excelTileGrad" x1="6" y1="16" x2="36" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1D8A4E" />
            <stop offset="1" stopColor="#0E5C31" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (tool === 'sql') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M10 17C10 11.4772 19.8497 7 32 7C44.1503 7 54 11.4772 54 17V47C54 52.5228 44.1503 57 32 57C19.8497 57 10 52.5228 10 47V17Z"
          fill="url(#sqlBodyGrad)"
        />
        <ellipse cx="32" cy="17" rx="22" ry="9.5" fill="#38BDF8" />
        <ellipse cx="32" cy="17" rx="18" ry="6.5" fill="#0EA5E9" fillOpacity="0.65" />
        <path
          d="M10 27C10 32.5228 19.8497 37 32 37C44.1503 37 54 32.5228 54 27"
          stroke="#7DD3FC"
          strokeWidth="2.5"
          strokeOpacity="0.55"
        />
        <path
          d="M10 37.5C10 43.0228 19.8497 47.5 32 47.5C44.1503 47.5 54 43.0228 54 37.5"
          stroke="#7DD3FC"
          strokeWidth="2.5"
          strokeOpacity="0.4"
        />
        <rect x="14" y="29" width="36" height="17" rx="4" fill="#082F49" fillOpacity="0.92" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1.5" />
        <text
          x="32"
          y="41.5"
          textAnchor="middle"
          fill="#F0F9FF"
          fontSize="12"
          fontWeight="800"
          fontFamily="Inter, system-ui, sans-serif"
          letterSpacing="1.2"
        >
          SQL
        </text>
        <defs>
          <linearGradient id="sqlBodyGrad" x1="10" y1="7" x2="54" y2="57" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0284C7" />
            <stop offset="1" stopColor="#0C4A6E" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (tool === 'powerbi') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect x="34" y="6" width="17" height="52" rx="3.5" fill="url(#pbiGradTall)" />
        <rect x="23" y="20" width="17" height="38" rx="3.5" fill="url(#pbiGradMid)" />
        <rect x="12" y="34" width="17" height="24" rx="3.5" fill="url(#pbiGradShort)" />
        <defs>
          <linearGradient id="pbiGradTall" x1="34" y1="6" x2="51" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F2C811" />
            <stop offset="1" stopColor="#C78C06" />
          </linearGradient>
          <linearGradient id="pbiGradMid" x1="23" y1="20" x2="40" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F8DC4F" />
            <stop offset="1" stopColor="#DEA30B" />
          </linearGradient>
          <linearGradient id="pbiGradShort" x1="12" y1="34" x2="29" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FDE77B" />
            <stop offset="1" stopColor="#F2C811" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M31.6 7C19.8 7 20.5 12.1 20.5 12.1V17.4H32V19H15.9C15.9 19 8.2 18.1 8.2 30.3C8.2 42.5 14.9 42 14.9 42H18.9V36.4C18.9 36.4 18.7 29.7 25.5 29.7H36.9C36.9 29.7 43.3 29.8 43.3 23.5V13.1C43.3 13.1 44.3 7 31.6 7ZM25.3 10.6C26.5 10.6 27.4 11.5 27.4 12.7C27.4 13.9 26.5 14.8 25.3 14.8C24.1 14.8 23.2 13.9 23.2 12.7C23.2 11.5 24.1 10.6 25.3 10.6Z"
        fill="url(#pyBlueGrad)"
      />
      <path
        d="M32.4 57C44.2 57 43.5 51.9 43.5 51.9V46.6H32V45H48.1C48.1 45 55.8 45.9 55.8 33.7C55.8 21.5 49.1 22 49.1 22H45.1V27.6C45.1 27.6 45.3 34.3 38.5 34.3H27.1C27.1 34.3 20.7 34.2 20.7 40.5V50.9C20.7 50.9 19.7 57 32.4 57ZM38.7 53.4C37.5 53.4 36.6 52.5 36.6 51.3C36.6 50.1 37.5 49.2 38.7 49.2C39.9 49.2 40.8 50.1 40.8 51.3C40.8 52.5 39.9 53.4 38.7 53.4Z"
        fill="url(#pyYellowGrad)"
      />
      <defs>
        <linearGradient id="pyBlueGrad" x1="8" y1="7" x2="43" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4B8BBE" />
          <stop offset="1" stopColor="#2B5B84" />
        </linearGradient>
        <linearGradient id="pyYellowGrad" x1="21" y1="22" x2="56" y2="57" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFE873" />
          <stop offset="1" stopColor="#E5B217" />
        </linearGradient>
      </defs>
    </svg>
  );
}

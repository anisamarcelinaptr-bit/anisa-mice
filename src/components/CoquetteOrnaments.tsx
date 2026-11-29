export function RibbonBow({className = 'w-10 h-6'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 64 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 18C26 9 13 4 9 11C5 18 16 24 32 18Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 18C38 9 51 4 55 11C59 18 48 24 32 18Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 19L23 32M32 19L41 32"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="32" cy="18" r="3" fill="currentColor" />
    </svg>
  );
}

export function VintageDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-2" aria-hidden="true">
      <span className="h-px flex-1 bg-[#ECC8C9]" />
      <RibbonBow className="w-8 h-5 text-[#D95C50]" />
      <span className="h-px flex-1 bg-[#ECC8C9]" />
    </div>
  );
}

export default function BrandLogo({ size = 28, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="30"
        fill="#0d1e36"
        stroke="#38bdf8"
        strokeWidth="2.5"
      />
      <path
        d="M 18 17 C 22 17, 26 20, 32 20 C 38 20, 42 17, 46 17 C 50 22, 51 31, 49 39 C 47 45, 40 49, 32 49 C 24 49, 17 45, 15 39 C 13 31, 14 22, 18 17 Z"
        fill="#f3f5f8"
      />
      <circle cx="24.5" cy="33" r="6.2" fill="#0d1e36" />
      <circle cx="39.5" cy="33" r="6.2" fill="#0d1e36" />
      <rect x="29.5" y="31.8" width="5" height="2.4" rx="1.2" fill="#0d1e36" />
      <path
        d="M 26 30.2 L 22.8 33 L 26 35.8"
        stroke="#38bdf8"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 38 30.2 L 41.2 33 L 38 35.8"
        stroke="#38bdf8"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M 29.2 38.8 L 32 42.8 L 34.8 38.8 Z" fill="#0d1e36" />
    </svg>
  );
}

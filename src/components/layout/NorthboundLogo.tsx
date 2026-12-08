interface NorthboundLogoProps {
  className?: string;
  size?: number;
}

export function NorthboundLogo({ className = '', size = 96 }: NorthboundLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="48" cy="42" r="30" fill="#FF3D3D" fillOpacity="0.78" />
      <circle cx="76" cy="46" r="28" fill="#FF47CC" fillOpacity="0.72" />
      <circle cx="62" cy="74" r="30" fill="#FA5CA6" fillOpacity="0.76" />
      <circle cx="38" cy="68" r="22" fill="#ED6339" fillOpacity="0.72" />
      <circle cx="62" cy="54" r="18" fill="#FF2D52" fillOpacity="0.65" />
    </svg>
  );
}

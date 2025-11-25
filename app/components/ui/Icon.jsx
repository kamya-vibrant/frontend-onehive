import { Icon as Iconify } from "@iconify/react";

export default function Icon({ name, size = 24, className = "" }) {
  return (
    <Iconify
      icon={name}
      width={size}
      height={size}
      className={className}
    />
  );
}
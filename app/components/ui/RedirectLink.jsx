import Link from "next/link";
import Image from "next/image";
import React from "react";

const RedirectLink = ({
  href = "#",
  label = "Click Here",
  type = "primary",       // primary | secondary
  underline = false,
  icon = null,
  iconPosition = "start", // start | end
  className = "",
}) => {
  const colors = {
    primary: "#065ED4",
    secondary: "#4D4D4D",
  };

  const color = colors[type] || colors.primary;

  return (
    <Link
      href={href}
      className={`flex w-fit items-center gap-2 text-sm transition-all ${className}`}
      style={{
        color: color,
        textDecoration: underline ? "underline" : "none",
      }}
    >
      {/* Icon Start */}
      {icon && iconPosition === "start" && (
        <Image src={icon} alt="icon" width={16} height={16} />
      )}

      {label}

      {/* Icon End */}
      {icon && iconPosition === "end" && (
        <Image src={icon} alt="icon" width={16} height={16} />
      )}
    </Link>
  );
};

export default RedirectLink;

import React from "react";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export default function SectionWrapper({
  children,
  className = "",
  ...rest
}: SectionWrapperProps) {
  return (
    <section
      className={`px-4 py-16 sm:py-20 ${className}`}
      {...rest}
    >
      {children}
    </section>
  );
}

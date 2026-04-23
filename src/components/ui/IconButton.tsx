import type { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

export const IconButton = ({
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button
      className={clsx("btn btn-secondary", className)}
      style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
      {...props}
    >
      {children}
    </button>
  );
};

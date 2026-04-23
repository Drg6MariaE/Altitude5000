import { forwardRef, type InputHTMLAttributes } from "react";
import clsx from "clsx";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  (props, ref) => {
    const { className, ...rest } = props;
    return <input ref={ref} className={clsx("input", className)} {...rest} />;
  }
);

Input.displayName = "Input";

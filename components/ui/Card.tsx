import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export default function Card({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "glass rounded-xl2 border shadow-card transition-transform duration-300",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

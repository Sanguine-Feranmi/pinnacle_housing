import { cn } from "@/lib/utils";

export default function Container({ className, children, ...props }) {
  return (
    <div className={cn("mx-auto w-full max-w-[1312px] px-4 sm:px-6 md:px-8 lg:px-16", className)} {...props}>
      {children}
    </div>
  );
}

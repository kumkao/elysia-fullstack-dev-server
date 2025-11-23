import type { PropsWithChildren } from "react";
import "@public/styles/global.css";

interface LayoutProps extends PropsWithChildren {
  className?: string;
}

export const AppLayout = ({ children }: LayoutProps) => {
  return <div>{children}</div>;
};

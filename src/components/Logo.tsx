import type { ReactNode } from "react";

const Logo = ({ children }: { children: ReactNode }) => {
  return <div className="mb-10 flex items-center gap-3">{children}</div>;
};

export default Logo;

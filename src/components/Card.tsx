import React from "react";
import type { ReactNode } from "react";

const Card = ({ children }: { children: ReactNode }) => {
  const [icon, title, number] = React.Children.toArray(children);

  return (
    <div className="flex h-24 w-64 items-center justify-center gap-4 rounded-lg bg-gray-100 p-3 text-center shadow-lg transition-all duration-300 hover:shadow-2xl">
      {icon}
      <div>
        <div className="w-24 sm:w-fit">
          {title}
          {number}
        </div>
      </div>
    </div>
  );
};

export default Card;

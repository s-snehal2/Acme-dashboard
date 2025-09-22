import React from "react";
import MyCardDetail from "./card-detail";
import { MyCardProps } from "./type";

export const Mycards = ({ cardData }: MyCardProps) => {
  return (
    <div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-2 p-0 ">
        {cardData.map((d) => (
          <MyCardDetail key={d.id} data={d} />
        ))}
      </div>
    </div>
  );
};

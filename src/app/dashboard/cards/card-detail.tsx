import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Detail } from "./type";
import { Icon } from "lucide-react";

export default function MyCardDetail({ data }: { data: Detail }) {
  console.log(data);
  return (
    <div className="">
      <Card key={data.id}>
        <CardHeader>
          <CardTitle className="flex justify-center ">
            <div className="flex items-center  gap-2">
              <data.icon />
              {data.heading}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center font-bold text-xl">
          {data.value}
        </CardContent>
      </Card>
    </div>
  );
}

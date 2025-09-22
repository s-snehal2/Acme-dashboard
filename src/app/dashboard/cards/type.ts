import { LucideIcon } from "lucide-react";

export type Detail = {
    id: number;
    heading: string;
    value: string;
    icon:LucideIcon;
}  


export type MyCardProps ={
    cardData : Detail[];
}
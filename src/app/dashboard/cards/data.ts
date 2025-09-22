import { HandCoins, ShoppingBasket, Wallet, Weight } from "lucide-react";
import { Detail } from "./type";



export const detail : Detail [] =[
    {
        id:1,
        heading: "Purchase",
        value: "$13,00,000",
        icon:ShoppingBasket,
    },

    {
        id:2,
        heading: "Sales",
        value: "$123,00,000",
        icon: Weight,
    },

    {
        id:3,
        heading: "Investment",
        value: "$225,30,000",
        icon: HandCoins,
    },

    {
        id:4,
        heading: "Profit",
        value: "$500,00,000",
        icon: Wallet,
    },
]
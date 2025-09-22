"use client";

import { TrendingUp } from "lucide-react";
import { PolarGrid, RadialBar, RadialBarChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export const description = "A radial chart with a grid";

const chartData = [
  { browser: "actual", profit: 275, fill: "var(--color-actual)" },
  { browser: "expected", profit: 200, fill: "var(--color-expected)" },
];

const chartConfig = {
  profit: {
    label: "Profit",
  },
  actual: {
    label: "Actual",
    color: "var(--chart-4)",
  },
  expected: {
    label: "Expected",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

export function ProfitChart() {
  return (
    <Card className="flex flex-col h-full transition-all duration-550 ease-in  hover:scale-95 hover:bg-muted/100">
      <CardHeader className="items-center pb-0">
        <CardTitle>Profit Analysis</CardTitle>
        <CardDescription>January - September 2025</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <RadialBarChart data={chartData} innerRadius={30} outerRadius={100}>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel nameKey="browser" />}
            />
            <PolarGrid gridType="circle" />
            <RadialBar dataKey="profit" />
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          Showing total visitors for the last 6 months
        </div>
      </CardFooter>
    </Card>
  );
}

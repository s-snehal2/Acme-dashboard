"use client";

import { TrendingUp } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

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
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export const description = "An area chart with a legend";

const chartData = [
  { month: "January", actual: 186, assume: 80 },
  { month: "February", actual: 305, assume: 200 },
  { month: "March", actual: 237, assume: 120 },
  { month: "April", actual: 73, assume: 190 },
  { month: "May", actual: 209, assume: 130 },
  { month: "June", actual: 214, assume: 140 },
  { month: "July", actual: 250, assume: 210 },
  { month: "August", actual: 380, assume: 400 },
];

const chartConfig = {
  actual: {
    label: "Actual",
    color: "var(--chart-1)",
  },
  assume: {
    label: "Assume",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function ProductionChart() {
  return (
    <Card className="h-full transition-all duration-550 ease-in  hover:scale-95 hover:bg-muted/100">
      <CardHeader>
        <CardTitle>Production Data</CardTitle>
        <CardDescription>
          Total production for the last 8 months
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-22">
        <ChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Area
              dataKey="assume"
              type="natural"
              fill="var(--color-assume)"
              fillOpacity={0.4}
              stroke="var(--color-assume)"
              stackId="a"
            />
            <Area
              dataKey="actual"
              type="natural"
              fill="var(--color-actual)"
              fillOpacity={0.4}
              stroke="var(--color-actual)"
              stackId="a"
            />
            <ChartLegend className="" content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      {/* <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 leading-none font-medium">
              Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
            </div>
            <div className="text-muted-foreground flex items-center gap-2 leading-none">
              January - June 2024
            </div>
          </div>
        </div>
      </CardFooter> */}

      <CardFooter className="flex-col gap-2 text-sm pt-16">
        <div className="flex items-center gap-2 leading-none font-medium">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          Showing producation for the last 8 months
        </div>
      </CardFooter>
    </Card>
  );
}

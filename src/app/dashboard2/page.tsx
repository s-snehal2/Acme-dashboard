import React from "react";
import { Mycards } from "./cards/my-card";
import { detail } from "./cards/data";
import { CurrentYear } from "./currentyeardata/current-year";
import { TotalSales } from "./totalsales/total-sales";

import HeaderSection from "./header/header";
import { SalesAnalysis } from "./Sales Analysis/salesanalysis-chart";
import { ProductionChart } from "./production/production-chart";
import { ProfitChart } from "./profitchart/profit-chart";

const page = () => {
  return (
    <div className="m-3">
      <div className="sticky top-0 z-30 bg-background">
        <HeaderSection />
      </div>
      <div className="p-1">
        <p className="text-2xl font-medium text-primary py-3 ">Dashboard</p>
        <Mycards cardData={detail} />
      </div>
      <div className="grid md:grid-cols-1 xl:grid-cols-2 gap-2 p-1 ">
        <div>
          <CurrentYear />
        </div>

        <div>
          <TotalSales />
        </div>
      </div>
      <div className="grid xl:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-2 p-1">
        <div>
          <SalesAnalysis />
        </div>
        <div>
          <ProductionChart />
        </div>
        <div>
          <ProfitChart />
        </div>
      </div>
    </div>
  );
};

export default page;

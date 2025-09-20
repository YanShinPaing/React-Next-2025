import Header from "@/features/static/components/Header";
import React from "react";
import InventorySection from "./InventorySection";
import VoucherSection from "./VoucherSection";
import { Toaster } from "sonner";

const Pos = () => {
  return (
    <>
      <Header />
      <div className="grid grid-cols-7">
        <InventorySection />
        <VoucherSection />
        <Toaster richColors position="bottom-right" />
      </div>
    </>
  );
};

export default Pos;

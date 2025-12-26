'use client'
import { useState } from "react";
import SectionTitle from "@/components/Title";
import RewardsFilterTabs from '@/components/Redeem/RedeemTabs'

export default function RedeemRewards() {
  return (
    <div>

        <SectionTitle title='Redeem Your Points' />
        <RewardsFilterTabs />

    </div>
  );
}
import React, { useEffect, useState } from "react";
import Layout from "../components/LayOut";

const donationGoal = 5000; // example goal in ETB
const totalDonated = 3200; // example total donated so far

const donationHistory = [
  { id: 1, date: "2025-07-01", amount: 1000, bank: "Awash Bank", status: "Completed" },
  { id: 2, date: "2025-06-25", amount: 500, bank: "CBE", status: "Completed" },
  { id: 3, date: "2025-06-10", amount: 1700, bank: "Dashen Bank", status: "Completed" },
];

export default function DonationPage() {
  const [fillPercent, setFillPercent] = useState(0);
  const targetPercent = Math.min((totalDonated / donationGoal) * 100, 100);

  useEffect(() => {
    // Animate from 0 to targetPercent smoothly on mount
    let start = 0;
    const duration = 1000; // animation duration in ms
    const increment = targetPercent / (duration / 10);

    const interval = setInterval(() => {
      start += increment;
      if (start >= targetPercent) {
        setFillPercent(targetPercent);
        clearInterval(interval);
      } else {
        setFillPercent(start);
      }
    }, 10);

    return () => clearInterval(interval);
  }, [targetPercent]);

  return (
    <Layout>
    <div className="p-4 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-primary text-center mb-8">Donation</h1>

      <div className="flex items-center justify-between mb-4 px-4">
        <p className="text-lg font-semibold text-primary">Total:{totalDonated.toLocaleString()} ETB</p>
        <p className="text-sm text-gray-600">Goal: {donationGoal.toLocaleString()} ETB</p>
      </div>

      <div className="w-full h-6 bg-gray-300 rounded-full overflow-hidden mb-8 mx-4">
        <div
          className="h-6 bg-accent transition-all duration-300 "
          style={{ width: `${fillPercent}%` }}
          aria-valuenow={fillPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>

      <h2 className="text-xl font-semibold text-primary mb-4 px-4">Donation History</h2>

      <div className="space-y-4 px-4">
        {donationHistory.length === 0 ? (
          <p className="text-gray-500">No donation history yet.</p>
        ) : (
          donationHistory.map(({ id, date, amount, bank, status }) => (
            <div
              key={id}
              className="relative bg-white rounded-lg shadow p-4 border border-primary"
            >
              <span className="absolute top-2 right-3 text-xs text-gray-500">{date}</span>
              <p className="text-lg font-semibold text-primary mb-1">{amount.toLocaleString()} ETB</p>
              <p className="text-sm text-gray-700 mb-1">Bank: {bank}</p>
              <p className="text-sm font-medium text-green-600">{status}</p>
            </div>
          ))
        )}
      </div>
    </div>
    </Layout>
  );
}

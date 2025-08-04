"use client"
import { useState } from "react"
import SectionWrapper from "./SectionWrapper"
import SectionTitle from "./SectionTitle"

export default function PricingCalculator() {
  const [users, setUsers] = useState(10)

  const calculatePrice = (users: number) => {
    if (users <= 10) return 19
    if (users <= 50) return 49
    return 99 + (users - 50) * 0.5
  }

  return (
    <SectionWrapper>
      <SectionTitle title="Pricing Calculator" />
      <div className="bg-white/10 backdrop-blur p-6 rounded-2xl shadow-xl max-w-md mx-auto text-white space-y-4">
        <label className="block">
          <span className="text-sm font-medium">Number of users</span>
          <input
            type="range"
            min={1}
            max={100}
            value={users}
            onChange={(e) => setUsers(Number(e.target.value))}
            className="w-full mt-2"
          />
          <div className="mt-1 text-center">{users} users</div>
        </label>
        <div className="text-center text-xl font-bold">
          Estimated Price: ₹{calculatePrice(users).toFixed(2)}/month
        </div>
      </div>
    </SectionWrapper>
  )
}

import SectionWrapper from "./SectionWrapper"
import SectionTitle from "./SectionTitle"
import Card from "./Card"
import Button from "./Button"

export default function Pricing() {
  return (
    <SectionWrapper>
      <SectionTitle title="Pricing Plans" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {["Starter", "Professional", "Enterprise"].map((plan, i) => (
          <Card key={i} title={plan} className="text-center">
            <p className="text-2xl font-bold mb-2">₹{(i + 1) * 999}/mo</p>
            <ul className="mb-4 space-y-1 text-white/80 text-sm">
              <li>+ Feature 1</li>
              <li>+ Feature 2</li>
              <li>+ Feature 3</li>
            </ul>
            <Button>Choose Plan</Button>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  )
}

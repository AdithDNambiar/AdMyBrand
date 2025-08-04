import SectionWrapper from "./SectionWrapper"
import SectionTitle from "./SectionTitle"
import FeatureItem from "./FeatureItem"
import { FaRocket, FaLock, FaMobileAlt, FaBolt, FaMagic, FaChartLine } from "react-icons/fa"

export default function Features() {
  return (
    <SectionWrapper>
      <SectionTitle title="Why Choose Us?" />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
        <FeatureItem icon={FaRocket} title="Fast Launch" desc="Get your page live in minutes" />
        <FeatureItem icon={FaLock} title="Secure" desc="End-to-end encryption and privacy" />
        <FeatureItem icon={FaMobileAlt} title="Mobile Friendly" desc="Looks great on all screens" />
        <FeatureItem icon={FaBolt} title="Fast Loading" desc="Optimized for performance" />
        <FeatureItem icon={FaMagic} title="Modern UI" desc="Trendy & aesthetic design" />
        <FeatureItem icon={FaChartLine} title="Results-Driven" desc="Designed to boost sales" />
      </div>
    </SectionWrapper>
  )
}

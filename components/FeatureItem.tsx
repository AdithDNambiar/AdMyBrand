import { IconType } from "react-icons"

interface Props {
  icon: IconType
  title: string
  desc: string
}
export default function FeatureItem({ icon: Icon, title, desc }: Props) {
  return (
    <div className="flex flex-col items-center text-center space-y-3">
      <Icon className="text-4xl text-accent" />
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-white/80">{desc}</p>
    </div>
  )
}

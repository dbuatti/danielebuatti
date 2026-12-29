import React from "react";
import { Leaf } from "lucide-react";
import PracticeCard from "@/components/PracticeCard";

const KinesiologyBanner: React.FC<{ className?: string }> = ({ className }) => (
  <PracticeCard
    className={className}
    icon={Leaf}
    eyebrow="Resonance Kinesiology"
    title={<>Kinesiology for the <em className="italic">nervous system</em></>}
    description="My separate kinesiology practice in Toorak. One-to-one sessions, booked separately from lessons."
    href="https://kinesiology.danielebuatti.com/"
    cta="Explore kinesiology"
  />
);

export default KinesiologyBanner;

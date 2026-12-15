import { ZGridView } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";

import { ZEmploymentCard } from "./employment-card.js";
import { useEmploymentService } from "./employment-service.mjs";

export function ZEmploymentPage() {
  const employment = useEmploymentService();

  return (
    <ZGridView
      className="ZEmploymentPage-root"
      dataSource={employment}
      GridProps={{
        gap: ZSizeFixed.Medium,
      }}
      renderItem={(v) => <ZEmploymentCard key={v._id} value={v} />}
    />
  );
}

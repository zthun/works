import { ZGridView } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";

import { ZEmploymentDetails } from "./employment-details.js";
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
      renderItem={(v) => <ZEmploymentDetails key={v._id} value={v} />}
    />
  );
}

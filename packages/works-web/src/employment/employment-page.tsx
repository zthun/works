import { ZAvatar, ZCard, ZGridView } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";

import { ZEmployment } from "../app/site-map.js";
import { ZEmploymentDetails } from "./employment-details.js";
import { useEmploymentService } from "./employment-service.mjs";

/**
 * Displays the work history from the active employment service.
 *
 * @returns
 *        A card containing the employment grid.
 */
export function ZEmploymentPage() {
  const employment = useEmploymentService();

  return (
    <ZCard
      className="ZEmploymentPage-root"
      TitleProps={{
        heading: ZEmployment.name,
        subHeading: ZEmployment.description,
        avatar: <ZAvatar value={ZEmployment.avatar} />,
      }}
    >
      <ZGridView
        dataSource={employment}
        GridProps={{
          gap: ZSizeFixed.Large,
        }}
        renderItem={(v) => <ZEmploymentDetails key={v._id} value={v} />}
      />
    </ZCard>
  );
}

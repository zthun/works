import type { IZComponentValueReadonly } from "@zthun/fashion-boutique";
import { ZCard, ZH5, ZImage, ZStack } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { firstDefined } from "@zthun/helpful-fn";
import { useMemo } from "react";

import { type IZEmployment, ZEmploymentBuilder } from "./employment.mjs";
import { ZEmploymentRoleDetails } from "./employment-role-details.js";

export interface IZEmploymentCard extends IZComponentValueReadonly<IZEmployment> {}

export function ZEmploymentCard({ value }: IZEmploymentCard) {
  const _value = useMemo(
    () => firstDefined(new ZEmploymentBuilder().build(), value),
    [value],
  );

  const { company, roles } = _value;

  return (
    <ZCard
      className="ZEmploymentCard-root"
      name={_value._id}
      TitleProps={{
        heading: (
          <ZH5 className="ZEmploymentCard-company-name" compact>
            {company?.name}
          </ZH5>
        ),
        avatar: (
          <ZImage
            src={company?.logo}
            width={ZSizeFixed.Medium}
            height={ZSizeFixed.Medium}
          />
        ),
      }}
    >
      <ZStack className="ZEmploymentCard-roles" gap={ZSizeFixed.Medium}>
        {roles?.map((r) => (
          <ZEmploymentRoleDetails key={r._id} value={r} />
        ))}
      </ZStack>
    </ZCard>
  );
}

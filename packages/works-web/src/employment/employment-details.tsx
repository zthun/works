import type { IZComponentValueReadonly } from "@zthun/fashion-boutique";
import {
  useFashionTheme,
  ZCaption,
  ZCard,
  ZH5,
  ZImage,
  ZLink,
  ZStack,
} from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { firstDefined } from "@zthun/helpful-fn";
import { startCase } from "lodash-es";
import { useMemo } from "react";

import {
  type IZEmployment,
  ZEmploymentBuilder,
  ZEmploymentLocation,
} from "./employment.mjs";
import { ZEmploymentRoleDetails } from "./employment-role-details.js";

export interface IZEmploymentCard extends IZComponentValueReadonly<IZEmployment> {}

export function ZEmploymentDetails({ value }: IZEmploymentCard) {
  const { secondary } = useFashionTheme();

  const _value = useMemo(
    () => firstDefined(new ZEmploymentBuilder().build(), value),
    [value],
  );

  const { company, roles, location = ZEmploymentLocation.Onsite } = _value;

  return (
    <ZCard
      className="ZEmploymentCard-root"
      name={_value._id}
      TitleProps={{
        heading: (
          <ZLink
            href={company?.website}
            target="_blank"
            fashion={secondary}
            label={
              <ZH5 className="ZEmploymentCard-company-name" compact>
                {company?.name}
              </ZH5>
            }
          />
        ),
        subHeading: <ZCaption compact>{startCase(location)}</ZCaption>,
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

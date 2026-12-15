import type { IZComponentValueReadonly } from "@zthun/fashion-boutique";
import {
  useFashionTheme,
  ZCard,
  ZChip,
  ZGrid,
  ZH5,
  ZImage,
  ZLink,
  ZStack,
} from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import type { IZFashion } from "@zthun/fashion-theme";
import { firstDefined } from "@zthun/helpful-fn";
import { useMemo } from "react";

import {
  type IZEmployment,
  ZEmploymentBuilder,
  ZEmploymentLocation,
} from "./employment.mjs";
import { ZEmploymentRoleDetails } from "./employment-role-details.js";

export interface IZEmploymentCard extends IZComponentValueReadonly<IZEmployment> {}

export function ZEmploymentCard({ value }: IZEmploymentCard) {
  const { secondary, primary, warning, success } = useFashionTheme();

  const _value = useMemo(
    () => firstDefined(new ZEmploymentBuilder().build(), value),
    [value],
  );

  const { company, roles, location = ZEmploymentLocation.OnSite } = _value;

  const locationToFashion: Record<ZEmploymentLocation, IZFashion> = useMemo(
    () => ({
      [ZEmploymentLocation.Remote]: success,
      [ZEmploymentLocation.Hybrid]: primary,
      [ZEmploymentLocation.OnSite]: warning,
    }),
    [success, primary, warning],
  );

  const fashion = locationToFashion[location];

  return (
    <ZCard
      className="ZEmploymentCard-root"
      name={_value._id}
      TitleProps={{
        heading: (
          <ZGrid
            columns={{ xl: "1fr auto", sm: "auto" }}
            gap={ZSizeFixed.Small}
            align={{ items: "center" }}
          >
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
            <ZChip fashion={fashion}>{location}</ZChip>
          </ZGrid>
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

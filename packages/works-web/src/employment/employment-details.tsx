import type { IZComponentValueReadonly } from "@zthun/fashion-boutique";
import {
  ZCaption,
  ZContentTitle,
  ZH5,
  ZImage,
  ZStack,
  ZTile,
} from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { firstDefined } from "@zthun/helpful-fn";
import { startCase } from "lodash-es";
import { useMemo } from "react";

import { ZCompanyBuilder } from "./company.mjs";
import {
  type IZEmployment,
  ZEmploymentBuilder,
  ZEmploymentLocation,
} from "./employment.mjs";
import { ZEmploymentRoleDetails } from "./employment-role-details.js";

/** Props for an employer tile with its positions. */
export interface IZEmploymentDetails extends IZComponentValueReadonly<IZEmployment> {}

/**
 * Renders an employer tile with its positions.
 *
 * @param props -
 *        The employment record to display, supplied as `value`.
 *
 * @returns
 *        A tile that opens the employer’s website when activated.
 */
export function ZEmploymentDetails({ value }: IZEmploymentDetails) {
  const _value = useMemo(
    () => firstDefined(new ZEmploymentBuilder().build(), value),
    [value],
  );

  const {
    company = ZCompanyBuilder.Empty,
    roles,
    location = ZEmploymentLocation.Onsite,
  } = _value;

  const { website = "", name, logo } = company;

  return (
    <ZTile
      className="ZEmploymentDetails-root"
      name={_value._id}
      onActivate={() => globalThis.open(website, "_blank", "noopener")}
    >
      <ZStack gap={ZSizeFixed.Medium}>
        <ZContentTitle
          heading={
            <ZH5 className="ZEmploymentDetails-company-name" compact>
              {name}
            </ZH5>
          }
          subHeading={<ZCaption compact>{startCase(location)}</ZCaption>}
          avatar={
            <ZImage
              src={logo}
              width={ZSizeFixed.Medium}
              height={ZSizeFixed.Medium}
            />
          }
        />
        {roles?.map((r) => (
          <ZEmploymentRoleDetails key={r._id} value={r} />
        ))}
      </ZStack>
    </ZTile>
  );
}

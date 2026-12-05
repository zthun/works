import { ZAvatar, ZCard } from "@zthun/fashion-boutique";

import { ZRouteAboutMe } from "../app/site-map.js";

export function ZAboutMePage() {
  return (
    <ZCard
      className="ZAboutMePage-root"
      TitleProps={{
        heading: ZRouteAboutMe.name,
        subHeading: ZRouteAboutMe.description,
        avatar: <ZAvatar value={ZRouteAboutMe.avatar} />,
      }}
    ></ZCard>
  );
}

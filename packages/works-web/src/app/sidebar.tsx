import {
  ZDivider,
  ZExplorerTreeNode,
  ZExplorerTreeNodeRoute,
  ZFlex,
  ZImage,
  ZStack,
} from "@zthun/fashion-boutique";
import { ZSizeFixed, ZSizeVaried } from "@zthun/fashion-tailor";

import { ZRoutesSiteMap } from "./site-map.js";

export function ZWorksSidebar() {
  return (
    <ZStack
      className="ZWorksSidebar-root"
      height={ZSizeVaried.Full}
      gap={ZSizeFixed.Medium}
    >
      <ZExplorerTreeNode
        nonInteractive
        avatar={
          <ZImage
            src="/images/svg/works.svg"
            width={ZSizeFixed.Small}

            fit="scale-down"
          />
        }
        heading="Zthunworks"
      />

      <ZDivider compact />

      <ZFlex grow={1}>
        {ZRoutesSiteMap.map((s) => (
          <ZExplorerTreeNodeRoute key={s.path} value={s} />
        ))}
      </ZFlex>
    </ZStack>
  );
}

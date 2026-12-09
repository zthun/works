import {
  useExplorer,
  ZExplorerTreeNode,
  ZExplorerTreeNodeRoute,
  ZFlex,
  ZImage,
  ZStack,
} from "@zthun/fashion-boutique";
import { ZSizeFixed, ZSizeVaried } from "@zthun/fashion-tailor";

import { ZRoutesSiteMap } from "./site-map.js";

export function ZWorksSidebar() {
  const { expanded } = useExplorer();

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
            src="/images/site-map/zthunworks.png"
            width={expanded ? ZSizeFixed.Medium : ZSizeFixed.Small}
            fit="scale-down"
          />
        }
        heading="thunworks"
      />

      <ZFlex grow={1}>
        {ZRoutesSiteMap.map((s) => (
          <ZExplorerTreeNodeRoute key={s.path} value={s} />
        ))}
      </ZFlex>
    </ZStack>
  );
}

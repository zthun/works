import { ZExplorer, ZOutlet, ZStyled } from "@zthun/fashion-boutique";

import { ZWorksHeader } from "./header.js";
import { ZWorksSidebar } from "./sidebar.js";

/**
 * Wraps the active page in the shared navigation layout.
 *
 * @returns
 *        The explorer with its header, sidebar and route outlet.
 */
export function ZWorksApp() {
  return (
    <ZStyled className="ZWorksApp-root">
      <ZExplorer sidebar={<ZWorksSidebar />} heading={<ZWorksHeader />}>
        <ZOutlet />
      </ZExplorer>
    </ZStyled>
  );
}

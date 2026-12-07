import { ZExplorer, ZOutlet, ZStyled } from "@zthun/fashion-boutique";

import { ZWorksHeader } from "./header.js";
import { ZWorksSidebar } from "./sidebar.js";

/**
 * Main application.
 *
 * @returns
 *        The jsx for rendering the application.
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

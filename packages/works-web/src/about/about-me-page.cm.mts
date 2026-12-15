import { ZCircusComponentModel } from "@zthun/cirque";

/**
 * Gives UI tests access to the About Me page. Driver failures reject the returned promises.
 */
export class ZAboutMePageComponentModel extends ZCircusComponentModel {
  /** CSS selector for the component root. */
  public static readonly Selector = ".ZAboutMePage-root";
}

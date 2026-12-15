import {
  useFashionTheme,
  ZIconFontAwesome,
  ZLink,
  ZStack,
} from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { ZOrientation } from "@zthun/helpful-fn";

import { UrlGithub, UrlLinkedIn } from "./site-map.js";

/**
 * Links to the GitHub and LinkedIn profiles.
 *
 * @returns
 *        A row of profile links that open in new tabs.
 */
export function ZWorksHeader() {
  const { opposite } = useFashionTheme();
  return (
    <ZStack
      orientation={ZOrientation.Horizontal}
      justify={{ content: "end" }}
      align={{ items: "center" }}
      gap={ZSizeFixed.Small}
    >
      <ZLink
        href={UrlGithub}
        name="github"
        target="_blank"
        label={
          <ZIconFontAwesome
            family="brands"
            name="github"
            fashion={opposite}
            width={ZSizeFixed.ExtraSmall}
          />
        }
      />
      <ZLink
        href={UrlLinkedIn}
        name="linked-in"
        target="_blank"
        label={
          <ZIconFontAwesome
            family="brands"
            name="linkedin"
            fashion={opposite}
            width={ZSizeFixed.ExtraSmall}
          />
        }
      />
    </ZStack>
  );
}

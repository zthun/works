import {
  useFashionTheme,
  ZIconFontAwesome,
  ZLink,
  ZStack,
} from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { ZOrientation } from "@zthun/helpful-fn";
import { ZUrlBuilder } from "@zthun/webigail-url";

const Github = new ZUrlBuilder().github("zthun").build();
const LinkedIn = new ZUrlBuilder().linkedIn("anthony-bonta").build();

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
        href={Github}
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
        href={LinkedIn}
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

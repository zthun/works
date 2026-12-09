import { ZCard, ZStack } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { ZOrientation } from "@zthun/helpful-fn";

export function ZSkillsPage() {
  return (
    <ZStack
      className="ZSkillsPage-root"
      orientation={ZOrientation.Vertical}
      gap={ZSizeFixed.Large}
    >
      <ZCard TitleProps={{ heading: "Languages" }} />
      <ZCard TitleProps={{ heading: "Frameworks" }} />
      <ZCard TitleProps={{ heading: "Tools" }} />
      <ZCard TitleProps={{ heading: "Cloud" }} />
    </ZStack>
  );
}

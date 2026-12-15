import {
  type IZComponentValueReadonly,
  ZCaption,
  ZContentTitle,
  ZH5,
  ZImage,
  ZParagraph,
  ZStack,
  ZTile,
} from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { firstDefined, ZOrientation } from "@zthun/helpful-fn";

import {
  type IZProject,
  ZProjectBuilder,
  ZProjectKind,
  ZProjectTechnology,
} from "./project.mjs";

/** Platform labels shown beside the technology icons. */
export const ZTechnologyDisplayMap: Record<ZProjectTechnology, string> = {
  [ZProjectTechnology.DotNet]: "Microsoft .Net",
  [ZProjectTechnology.Java]: "Java",
  [ZProjectTechnology.Node]: "Node JS",
  [ZProjectTechnology.Other]: "Other",
};

/** Artifact labels shown beside the project kind icons. */
export const ZKindDisplayMap: Record<ZProjectKind, string> = {
  [ZProjectKind.Console]: "Console Application",
  [ZProjectKind.Desktop]: "Desktop Application",
  [ZProjectKind.Library]: "Project Library",
  [ZProjectKind.Other]: "Other",
  [ZProjectKind.Web]: "Website",
};

/** Props for a project tile that links to its source. */
export interface IZProjectTile extends IZComponentValueReadonly<IZProject> {}

/**
 * Renders a project tile that links to its source.
 *
 * @param props -
 *        The project to display, supplied as `value`.
 *
 * @returns
 *        A tile that opens the project source when activated.
 */
export function ZProjectTile({ value }: IZProjectTile) {
  const { _id, kind, description, technology, name, source } = firstDefined(
    ZProjectBuilder.empty(),
    value,
  );

  return (
    <ZTile
      key={_id}
      className="ZProjectTile-root"
      name={_id}
      onActivate={() => globalThis.open(firstDefined("#", source), "_blank")}
    >
      <ZStack gap={ZSizeFixed.Small}>
        <ZContentTitle
          avatar={
            <ZImage
              width={ZSizeFixed.Medium}
              height={ZSizeFixed.Medium}
              src={`/images/project/${_id}.png`}
            />
          }
          heading={<ZH5 compact>{name}</ZH5>}
        />

        <ZStack
          orientation={ZOrientation.Horizontal}
          gap={ZSizeFixed.ExtraSmall}
          align={{ items: "center" }}
        >
          <ZImage
            width={ZSizeFixed.Small}
            height={ZSizeFixed.Small}
            src={`/images/project-technology/${technology}.png`}
          />
          <ZCaption compact>{ZTechnologyDisplayMap[technology]}</ZCaption>
        </ZStack>

        <ZStack
          orientation={ZOrientation.Horizontal}
          gap={ZSizeFixed.ExtraSmall}
          align={{ items: "center" }}
        >
          <ZImage
            width={ZSizeFixed.Small}
            height={ZSizeFixed.Small}
            src={`/images/project-kind/${kind}.png`}
          />
          <ZCaption compact>{ZKindDisplayMap[kind]}</ZCaption>
        </ZStack>

        <ZParagraph compact>{description}</ZParagraph>
      </ZStack>
    </ZTile>
  );
}

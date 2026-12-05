import {
  ZAvatar,
  ZAvatarImageBuilder,
  ZCaption,
  ZCard,
  ZContentTitle,
  ZGridView,
  ZH5,
  ZParagraph,
  ZStack,
  ZTile,
} from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { firstDefined, ZOrientation } from "@zthun/helpful-fn";

import { ZRouteProjects } from "../app/site-map.js";
import type { IZProject } from "./project.mjs";
import { ZProjectKind, ZProjectTechnology } from "./project.mjs";
import { useProjectsService } from "./projects-service.mjs";

export const ZTechnologyDisplayMap: Record<ZProjectTechnology, string> = {
  [ZProjectTechnology.DotNet]: "Microsoft .Net",
  [ZProjectTechnology.Java]: "Java",
  [ZProjectTechnology.Node]: "Node JS",
  [ZProjectTechnology.Other]: "Other",
};

export const ZKindDisplayMap: Record<ZProjectKind, string> = {
  [ZProjectKind.Console]: "Console Application",
  [ZProjectKind.Desktop]: "Desktop Application",
  [ZProjectKind.Library]: "Project Library",
  [ZProjectKind.Other]: "Other",
  [ZProjectKind.Web]: "Website",
};

export function ZProjectsPage() {
  const projects = useProjectsService();

  const renderProjectTile = (project: IZProject) => {
    const { _id, kind, technology, name, source } = project;

    const avatar = new ZAvatarImageBuilder()
      .src(`/images/project/${_id}.png`)
      .build();

    const _kindAvatar = new ZAvatarImageBuilder()
      .src(`/images/project-kind/${kind}.png`)
      .build();
    const _kindName = ZKindDisplayMap[kind];

    const _technologyAvatar = new ZAvatarImageBuilder()
      .src(`/images/project-technology/${technology}.png`)
      .build();
    const _technologyName = ZTechnologyDisplayMap[technology];

    return (
      <ZTile
        key={_id}
        className="ZProjectsPage-project"
        name={_id}
        onActivate={() => globalThis.open(firstDefined("#", source), "_blank")}
      >
        <ZStack gap={ZSizeFixed.Small}>
          <ZContentTitle
            avatar={
              <ZAvatar
                value={avatar}
                width={ZSizeFixed.Medium}
                height={ZSizeFixed.Medium}
              />
            }
            heading={<ZH5 compact>{name}</ZH5>}
          />

          <ZStack
            orientation={ZOrientation.Horizontal}
            gap={ZSizeFixed.ExtraSmall}
            align={{ items: "center" }}
          >
            <ZAvatar
              value={_technologyAvatar}
              width={ZSizeFixed.Small}
              height={ZSizeFixed.Small}
            />
            <ZCaption compact>{_technologyName}</ZCaption>
          </ZStack>

          <ZStack
            orientation={ZOrientation.Horizontal}
            gap={ZSizeFixed.ExtraSmall}
            align={{ items: "center" }}
          >
            <ZAvatar
              value={_kindAvatar}
              width={ZSizeFixed.Small}
              height={ZSizeFixed.Small}
            />
            <ZCaption compact>{_kindName}</ZCaption>
          </ZStack>

          <ZParagraph compact>{project.description}</ZParagraph>
        </ZStack>
      </ZTile>
    );
  };

  return (
    <ZCard
      className="ZProjectsPage-root"
      TitleProps={{
        heading: ZRouteProjects.name,
        subHeading: ZRouteProjects.description,
        avatar: <ZAvatar value={ZRouteProjects.avatar} />,
      }}
    >
      <ZGridView
        className="ZProjectsPage-root"
        dataSource={projects}
        GridProps={{
          gap: ZSizeFixed.Small,
          columns: {
            xl: "1fr 1fr",
            sm: "1fr",
          },
        }}
        renderItem={renderProjectTile}
      />
    </ZCard>
  );
}

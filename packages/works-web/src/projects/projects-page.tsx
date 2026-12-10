import { ZAvatar, ZCard, ZGridView } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";

import { ZRouteProjects } from "../app/site-map.js";
import { ZProjectTile } from "./project-tile.js";
import { useProjectsService } from "./projects-service.mjs";

export function ZProjectsPage() {
  const projects = useProjectsService();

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
        renderItem={(p) => <ZProjectTile key={p._id} value={p} />}
      />
    </ZCard>
  );
}

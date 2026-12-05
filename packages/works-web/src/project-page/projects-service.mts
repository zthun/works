import type { IZDataRequest, IZDataSource } from "@zthun/helpful-query";
import {
  ZDataSearchFields,
  ZDataSourceStatic,
  ZDataSourceStaticOptionsBuilder,
} from "@zthun/helpful-query";
import { createContext, use } from "react";

import { type IZProject, ZProjectKnown } from "../project/project.mjs";

/**
 * A service that retrieves all known projects.
 */
export interface IZProjectsService extends IZDataSource<IZProject> {}

/**
 * A service that retrieves all known projects.
 */
export class ZProjectsService implements IZProjectsService {
  private static readonly search = new ZDataSearchFields<IZProject>([
    "name",
    "description",
    "kind",
    "technology",
  ]);

  private static readonly options =
    new ZDataSourceStaticOptionsBuilder<IZProject>()
      .search(ZProjectsService.search)
      .build();

  private static readonly source = new ZDataSourceStatic<IZProject>(
    ZProjectKnown.all(),
    ZProjectsService.options,
  );

  public async count(request: IZDataRequest): Promise<number> {
    return ZProjectsService.source.count(request);
  }

  public async retrieve(request: IZDataRequest): Promise<IZProject[]> {
    return ZProjectsService.source.retrieve(request);
  }
}

export function createDefaultProjectsService(): IZProjectsService {
  return new ZProjectsService();
}

export const ZProjectsServiceContext = createContext(
  createDefaultProjectsService(),
);

export const useProjectsService = () => use(ZProjectsServiceContext);

import type { IZDataRequest, IZDataSource } from "@zthun/helpful-query";
import {
  ZDataSearchFields,
  ZDataSourceStatic,
  ZDataSourceStaticOptionsBuilder,
} from "@zthun/helpful-query";
import { createContext, use } from "react";

import { type IZProject, ZProjectKnown } from "./project.mjs";

/**
 * Data source for the project grid.
 */
export interface IZProjectsService extends IZDataSource<IZProject> {}

/**
 * Searches bundled projects by name, description, kind and technology.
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

  /**
   * Counts matching projects before pagination.
   *
   * @param request -
   *        The search and filter criteria to apply.
   *
   * @returns
   *        The total number of matches.
   *        The promise rejects if the data source cannot process the query.
   */
  public async count(request: IZDataRequest): Promise<number> {
    return ZProjectsService.source.count(request);
  }

  /**
   * Queries the bundled projects.
   *
   * @param request -
   *        Search, filter, sort and pagination options.
   *
   * @returns
   *        The requested records, or an empty array if none match.
   *        The promise rejects if the data source cannot process the query.
   */
  public async retrieve(request: IZDataRequest): Promise<IZProject[]> {
    return ZProjectsService.source.retrieve(request);
  }
}

/**
 * Creates a service backed by the bundled projects.
 *
 * @returns
 *        A new service instance that queries the shared projects data.
 */
export function createDefaultProjectsService(): IZProjectsService {
  return new ZProjectsService();
}

/**
 * Provides the projects data source to descendants. Defaults to bundled data.
 */
export const ZProjectsServiceContext = createContext(
  createDefaultProjectsService(),
);

/**
 * Reads the projects service from React context.
 *
 * @returns
 *        The nearest provider’s service, or the default service if absent.
 */
export const useProjectsService = () => use(ZProjectsServiceContext);

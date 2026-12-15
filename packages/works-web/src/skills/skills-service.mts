import type { IZDataRequest, IZDataSource } from "@zthun/helpful-query";
import {
  ZDataRequestBuilder,
  ZDataSearchFields,
  ZDataSourceStatic,
  ZDataSourceStaticOptionsBuilder,
  ZFilterCollectionBuilder,
} from "@zthun/helpful-query";
import { useAsyncState } from "@zthun/helpful-react";
import { createContext, use } from "react";

import type { IZSkill } from "./skill.mjs";
import type { ZSkillId } from "./skill-id.mjs";
import { ZSkillKnown } from "./skill-known.mjs";

/** Data source for querying skills. */
export interface IZSkillsService extends IZDataSource<IZSkill> {}

/** Searches bundled skills by name and category. */
export class ZSkillsService implements IZSkillsService {
  private static readonly search = new ZDataSearchFields<IZSkill>([
    "name",
    "type",
  ]);

  private static readonly options =
    new ZDataSourceStaticOptionsBuilder<IZSkill>()
      .search(ZSkillsService.search)
      .build();

  private static readonly source = new ZDataSourceStatic<IZSkill>(
    ZSkillKnown.all(),
    ZSkillsService.options,
  );

  /**
   * Counts matching skills before pagination.
   *
   * @param request -
   *        The search and filter criteria to apply.
   *
   * @returns
   *        The total number of matches.
   *        The promise rejects if the data source cannot process the query.
   */
  public async count(request: IZDataRequest): Promise<number> {
    return ZSkillsService.source.count(request);
  }

  /**
   * Queries the bundled skills.
   *
   * @param request -
   *        Search, filter, sort and pagination options.
   *
   * @returns
   *        The requested records, or an empty array if none match.
   *        The promise rejects if the data source cannot process the query.
   */
  public async retrieve(request: IZDataRequest): Promise<IZSkill[]> {
    return ZSkillsService.source.retrieve(request);
  }
}

/**
 * Creates a service backed by the bundled skills.
 *
 * @returns
 *        A new service instance that queries the shared skills data.
 */
export function createDefaultSkillsService(): IZSkillsService {
  return new ZSkillsService();
}

/**
 * Provides the skills data source to descendants. Defaults to bundled data.
 */
export const ZSkillsServiceContext = createContext(
  createDefaultSkillsService(),
);

/**
 * Reads the skills service from React context.
 *
 * @returns
 *        The nearest provider’s service, or the default service if absent.
 */
export const useSkillsService = () => use(ZSkillsServiceContext);

/**
 * Looks up the skills referenced by a role.
 *
 * @param ids -
 *        Catalog keys to match. Reuse the array to avoid repeating the query.
 *
 * @returns
 *        Async state containing a map of matching skills keyed by ID.
 */
export function useSkillsById(ids: ZSkillId[]) {
  const skills = useSkillsService();
  return useAsyncState(async () => {
    const filter = new ZFilterCollectionBuilder()
      .subject("_id")
      .in()
      .values(ids)
      .build();
    const request = new ZDataRequestBuilder().filter(filter).build();
    const results = await skills.retrieve(request);
    return new Map(results.map((skill) => [skill._id, skill]));
  }, [skills, ids]);
}

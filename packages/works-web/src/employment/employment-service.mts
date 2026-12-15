import type { IZDataRequest, IZDataSource } from "@zthun/helpful-query";
import {
  ZDataSearchFields,
  ZDataSourceStatic,
  ZDataSourceStaticOptionsBuilder,
} from "@zthun/helpful-query";
import { createContext, use } from "react";

import type { IZEmployment } from "./employment.mjs";
import { ZEmploymentKnown } from "./employment-known.mjs";

/** Data source for querying employment records. */
export interface IZEmploymentService extends IZDataSource<IZEmployment> {}

/**
 * Searches bundled employment records by company name and work arrangement.
 */
export class ZEmploymentService implements IZEmploymentService {
  private static readonly search = new ZDataSearchFields<IZEmployment>([
    "company.name",
    "location",
  ]);

  private static readonly options =
    new ZDataSourceStaticOptionsBuilder<IZEmployment>()
      .search(ZEmploymentService.search)
      .build();

  private static readonly source = new ZDataSourceStatic<IZEmployment>(
    ZEmploymentKnown.all(),
    ZEmploymentService.options,
  );

  /**
   * Counts matching employment records before pagination.
   *
   * @param request -
   *        The search and filter criteria to apply.
   *
   * @returns
   *        The total number of matches.
   *        The promise rejects if the data source cannot process the query.
   */
  public async count(request: IZDataRequest): Promise<number> {
    return ZEmploymentService.source.count(request);
  }

  /**
   * Queries the bundled employment records.
   *
   * @param request -
   *        Search, filter, sort and pagination options.
   *
   * @returns
   *        The requested records, or an empty array if none match.
   *        The promise rejects if the data source cannot process the query.
   */
  public async retrieve(request: IZDataRequest): Promise<IZEmployment[]> {
    return ZEmploymentService.source.retrieve(request);
  }
}

/**
 * Creates a service backed by the bundled employment records.
 *
 * @returns
 *        A new service instance that queries the shared employment data.
 */
export function createDefaultEmploymentService(): IZEmploymentService {
  return new ZEmploymentService();
}

/**
 * Provides the employment data source to descendants. Defaults to bundled data.
 */
export const ZEmploymentServiceContext = createContext(
  createDefaultEmploymentService(),
);

/**
 * Reads the employment service from React context.
 *
 * @returns
 *        The nearest provider’s service, or the default service if absent.
 */
export const useEmploymentService = () => use(ZEmploymentServiceContext);

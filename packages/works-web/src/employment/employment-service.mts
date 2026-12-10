import type { IZDataRequest, IZDataSource } from "@zthun/helpful-query";
import {
  ZDataSearchFields,
  ZDataSourceStatic,
  ZDataSourceStaticOptionsBuilder,
} from "@zthun/helpful-query";
import { createContext, use } from "react";

import type { IZEmployment } from "./employment.mjs";
import { ZEmploymentKnown } from "./employment-known.mjs";

export interface IZEmploymentService extends IZDataSource<IZEmployment> {}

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

  public async count(request: IZDataRequest): Promise<number> {
    return ZEmploymentService.source.count(request);
  }

  public async retrieve(request: IZDataRequest): Promise<IZEmployment[]> {
    return ZEmploymentService.source.retrieve(request);
  }
}

export function createDefaultEmploymentService(): IZEmploymentService {
  return new ZEmploymentService();
}

export const ZEmploymentServiceContext = createContext(
  createDefaultEmploymentService(),
);

export const useEmploymentService = () => use(ZEmploymentServiceContext);

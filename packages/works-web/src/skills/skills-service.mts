import type { IZDataRequest, IZDataSource } from "@zthun/helpful-query";
import {
  ZDataRequestBuilder,
  ZDataSearchFields,
  ZDataSourceStatic,
  ZDataSourceStaticOptionsBuilder,
  ZFilterBinaryBuilder,
} from "@zthun/helpful-query";
import { useAsyncState } from "@zthun/helpful-react";
import { createContext, use, useMemo } from "react";

import { type IZSkill, type ZSkillType } from "./skill.mjs";
import { ZSkillsKnown } from "./skills-known.mjs";

export interface IZSkillsService extends IZDataSource<IZSkill> {}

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
    ZSkillsKnown.all(),
    ZSkillsService.options,
  );

  public async count(request: IZDataRequest): Promise<number> {
    return ZSkillsService.source.count(request);
  }

  public async retrieve(request: IZDataRequest): Promise<IZSkill[]> {
    return ZSkillsService.source.retrieve(request);
  }
}

export function createDefaultSkillsService(): IZSkillsService {
  return new ZSkillsService();
}

export const ZSkillsServiceContext = createContext(
  createDefaultSkillsService(),
);

export const useSkillsService = () => use(ZSkillsServiceContext);

export function useSkillsOfType(type: ZSkillType) {
  const skills = useSkillsService();
  const request = useMemo(
    () =>
      new ZDataRequestBuilder()
        .filter(
          new ZFilterBinaryBuilder()
            .subject("type")
            .equal()
            .value(type)
            .build(),
        )
        .build(),
    [type],
  );

  return useAsyncState(() => skills.retrieve(request), [skills, request]);
}

import type { IZEmployment } from "./employment.mjs";

export class ZEmploymentKnown {
  public static all(): IZEmployment[] {
    // Note that this doesn't use ZTag by design.
    // Employment is supposed to be linear time sorted
    // so rather than have to always sort on retrieve,
    // we just sort it here when the array is created.
    return [];
  }
}

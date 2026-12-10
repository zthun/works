import { isTagged, ZTag } from "@zthun/helpful-reflection";

import { type IZCompany, ZCompanyBuilder } from "./company.mjs";
import { castCompanyId } from "./company-id.mjs";

const KnownCompany = "known-company";

export class ZCompanyKnown {
  public static all(): IZCompany[] {
    return Object.getOwnPropertyNames(ZCompanyKnown)
      .filter((name) => isTagged(KnownCompany, ZCompanyKnown, name))
      .map((name) => ZCompanyKnown[name] as () => IZCompany)
      .map((createCompany) => createCompany.call(ZCompanyKnown));
  }

  @ZTag(KnownCompany)
  public static microtechSystems(): IZCompany {
    return new ZCompanyBuilder()
      .id(castCompanyId("microtech-systems-inc"))
      .name("Microtech Systems, Inc.")
      .logo("/images/company/microtech-systems-inc.png")
      .website("https://www.microtech.com/")
      .build();
  }

  @ZTag(KnownCompany)
  public static exterroFtk(): IZCompany {
    return new ZCompanyBuilder()
      .id(castCompanyId("exterro-ftk"))
      .name("Exterro FTK")
      .logo("/images/company/exterro-ftk.png")
      .website("https://www.exterro.com/digital-forensics-software")
      .build();
  }

  @ZTag(KnownCompany)
  public static woltersKluwer(): IZCompany {
    return new ZCompanyBuilder()
      .id(castCompanyId("wolters-kluwer"))
      .name("Wolters Kluwer")
      .logo("/images/company/wolters-kluwer.png")
      .website("https://www.wolterskluwer.com/en")
      .build();
  }

  @ZTag(KnownCompany)
  public static trintech(): IZCompany {
    return new ZCompanyBuilder()
      .id(castCompanyId("trintech"))
      .name("Trintech")
      .logo("/images/company/trintech.png")
      .website("https://www.trintech.com/")
      .build();
  }

  @ZTag(KnownCompany)
  public static homecareHomebase(): IZCompany {
    return new ZCompanyBuilder()
      .id(castCompanyId("homecare-homebase"))
      .name("Homecare Homebase")
      .logo("/images/company/homecare-homebase.png")
      .website("https://hchb.com/")
      .build();
  }

  @ZTag(KnownCompany)
  public static apriori(): IZCompany {
    return new ZCompanyBuilder()
      .id(castCompanyId("apriori"))
      .name("aPriori")
      .logo("/images/company/apriori.png")
      .website("https://www.apriori.com/")
      .build();
  }

  @ZTag(KnownCompany)
  public static gafEnergy(): IZCompany {
    return new ZCompanyBuilder()
      .id(castCompanyId("gaf-energy"))
      .name("GAF Energy")
      .logo("/images/company/gaf-energy.png")
      .website("https://www.gaf.energy/")
      .build();
  }
}

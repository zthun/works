import { type IZCompany, ZCompanyBuilder } from "./company.mjs";
import { castCompanyId } from "./company-id.mjs";

/** Creates employer profiles for the work history. */
export class ZCompanyKnown {
  /**
   * Creates the employer profile for Microtech Systems, Inc.
   *
   * @returns
   *        A new company record with its ID, name, logo and website.
   */
  public static microtechSystems(): IZCompany {
    return new ZCompanyBuilder()
      .id(castCompanyId("microtech-systems-inc"))
      .name("Microtech Systems, Inc.")
      .logo("/images/company/microtech-systems-inc.png")
      .website("https://www.microtech.com/")
      .build();
  }

  /**
   * Creates the employer profile for Exterro FTK.
   *
   * @returns
   *        A new company record with its ID, name, logo and website.
   */
  public static exterroFtk(): IZCompany {
    return new ZCompanyBuilder()
      .id(castCompanyId("exterro-ftk"))
      .name("Exterro FTK")
      .logo("/images/company/exterro-ftk.png")
      .website("https://www.exterro.com/digital-forensics-software")
      .build();
  }

  /**
   * Creates the employer profile for Wolters Kluwer.
   *
   * @returns
   *        A new company record with its ID, name, logo and website.
   */
  public static woltersKluwer(): IZCompany {
    return new ZCompanyBuilder()
      .id(castCompanyId("wolters-kluwer"))
      .name("Wolters Kluwer")
      .logo("/images/company/wolters-kluwer.png")
      .website("https://www.wolterskluwer.com/en")
      .build();
  }

  /**
   * Creates the employer profile for Trintech.
   *
   * @returns
   *        A new company record with its ID, name, logo and website.
   */
  public static trintech(): IZCompany {
    return new ZCompanyBuilder()
      .id(castCompanyId("trintech"))
      .name("Trintech")
      .logo("/images/company/trintech.png")
      .website("https://www.trintech.com/")
      .build();
  }

  /**
   * Creates the employer profile for Homecare Homebase.
   *
   * @returns
   *        A new company record with its ID, name, logo and website.
   */
  public static homecareHomebase(): IZCompany {
    return new ZCompanyBuilder()
      .id(castCompanyId("homecare-homebase"))
      .name("Homecare Homebase")
      .logo("/images/company/homecare-homebase.png")
      .website("https://hchb.com/")
      .build();
  }

  /**
   * Creates the employer profile for aPriori.
   *
   * @returns
   *        A new company record with its ID, name, logo and website.
   */
  public static apriori(): IZCompany {
    return new ZCompanyBuilder()
      .id(castCompanyId("apriori"))
      .name("aPriori")
      .logo("/images/company/apriori.png")
      .website("https://www.apriori.com/")
      .build();
  }

  /**
   * Creates the employer profile for GAF Energy.
   *
   * @returns
   *        A new company record with its ID, name, logo and website.
   */
  public static gafEnergy(): IZCompany {
    return new ZCompanyBuilder()
      .id(castCompanyId("gaf-energy"))
      .name("GAF Energy")
      .logo("/images/company/gaf-energy.png")
      .website("https://www.gaf.energy/")
      .build();
  }
}

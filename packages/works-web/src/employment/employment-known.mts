import { ZSkillKnown } from "../skills/skill-known.mjs";
import { ZCompanyKnown } from "./company-known.mjs";
import { type IZEmployment, ZEmploymentBuilder } from "./employment.mjs";
import { ZRoleBuilder } from "./role.mjs";

/** Groups roles by employer for the Employment page. */
export class ZEmploymentKnown {
  /**
   * Collects the work history for the Employment page.
   *
   * @returns
   *        Fresh employment records in reverse chronological order.
   */
  public static all(): IZEmployment[] {
    return [
      ZEmploymentKnown.gafEnergy(),
      ZEmploymentKnown.apriori(),
      ZEmploymentKnown.homecareHomebase(),
      ZEmploymentKnown.trintech(),
      ZEmploymentKnown.woltersKluwer(),
      ZEmploymentKnown.exterroFtk(),
      ZEmploymentKnown.microtechSystems(),
    ];
  }

  // The resume gives month-level dates. Each date represents the start of that month.
  /**
   * Collects the positions held at Microtech Systems, Inc.
   *
   * @returns
   *        A new record with the employer, work arrangement and roles.
   */
  public static microtechSystems(): IZEmployment {
    return new ZEmploymentBuilder()
      .id("microtech-systems-inc")
      .company(ZCompanyKnown.microtechSystems())
      .onsite()
      .role(
        new ZRoleBuilder()
          .id("microtech-systems-inc-junior-software-engineer")
          .title("Junior Software Engineer")
          .start("2005-07-01")
          .end("2010-10-01")
          .responsibility(
            "Owned DiscPrint and MyDisc, two legacy MFC desktop applications.",
          )
          .responsibility(
            "Improved code quality, application stability, and internal " +
              "tooling.",
          )
          .achievement(
            "Reduced DiscPrint support tickets to nearly zero through " +
              "debugging and refactoring.",
          )
          .achievement(
            "Improved the maintainability and performance of the MFC codebase.",
          )
          .achievement(
            "Rebuilt the internal help desk system in Windows Forms.",
          )
          .achievement(
            "Designed an update mechanism to deliver fixes and patches to " +
              "customer installations.",
          )
          .achievement(
            "Created the company's first internal API for communication " +
              "between applications.",
          )
          .skill(ZSkillKnown.dotNet()._id)
          .build(),
      )
      .build();
  }

  /**
   * Collects the positions held at Exterro FTK.
   *
   * @returns
   *        A new record with the employer, work arrangement and roles.
   */
  public static exterroFtk(): IZEmployment {
    return new ZEmploymentBuilder()
      .id("exterro-ftk")
      .company(ZCompanyKnown.exterroFtk())
      .onsite()
      .role(
        new ZRoleBuilder()
          .id("exterro-ftk-senior-software-engineer")
          .title("Senior Software Engineer")
          .start("2010-10-01")
          .end("2015-04-01")
          .responsibility(
            "Worked on Summation, a Silverlight application using MVVM, " +
              "with a focus on performance, code quality, and helping other " +
              "developers.",
          )
          .achievement(
            "Built a dynamic model system that resolved recurring WCF data " +
              "corruption in production.",
          )
          .achievement(
            "Helped introduce test-driven development into the primary " +
              "product line and reduce regressions.",
          )
          .achievement(
            "Optimized wire transactions, doubling performance and " +
              "reducing communication overhead.",
          )
          .achievement("Trained peers in AngularJS, JavaScript, CSS, and HTML.")
          .skill(ZSkillKnown.dotNet()._id)
          .skill(ZSkillKnown.javaScript()._id)
          .skill(ZSkillKnown.css()._id)
          .skill(ZSkillKnown.html()._id)
          .skill(ZSkillKnown.testDrivenDevelopment()._id)
          .build(),
      )
      .build();
  }

  /**
   * Collects the positions held at Wolters Kluwer.
   *
   * @returns
   *        A new record with the employer, work arrangement and roles.
   */
  public static woltersKluwer(): IZEmployment {
    return new ZEmploymentBuilder()
      .id("wolters-kluwer")
      .company(ZCompanyKnown.woltersKluwer())
      .onsite()
      .role(
        new ZRoleBuilder()
          .id("wolters-kluwer-senior-software-engineer")
          .title("Senior Software Engineer")
          .start("2015-05-01")
          .end("2018-05-01")
          .responsibility(
            "Joined late-stage development of Practice Billing and " +
              "Invoicing during a desktop-to-web migration using AngularJS, " +
              "C# Web API, and Microsoft SQL Server.",
          )
          .achievement(
            "Led internal sessions on modern web technologies and " +
              "development practices.",
          )
          .achievement(
            "Established test-driven development standards for the UI.",
          )
          .achievement(
            "Created Microsoft Azure deployment standards for web " +
              "applications.",
          )
          .achievement(
            "Earned Employee of the Quarter for work on architecture " +
              "standards, including organization-wide adoption of NuGet.",
          )
          .achievement(
            "Introduced task runners to streamline UI development and make " +
              "builds more consistent.",
          )
          .skill(ZSkillKnown.javaScript()._id)
          .skill(ZSkillKnown.cSharp()._id)
          .skill(ZSkillKnown.sqlServer()._id)
          .skill(ZSkillKnown.azure()._id)
          .skill(ZSkillKnown.testDrivenDevelopment()._id)
          .build(),
      )
      .build();
  }

  /**
   * Collects the positions held at Trintech.
   *
   * @returns
   *        A new record with the employer, work arrangement and roles.
   */
  public static trintech(): IZEmployment {
    return new ZEmploymentBuilder()
      .id("trintech")
      .company(ZCompanyKnown.trintech())
      .hybrid()
      .role(
        new ZRoleBuilder()
          .id("trintech-senior-software-engineer")
          .title("Senior Software Engineer")
          .start("2018-05-01")
          .end("2021-01-01")
          .responsibility(
            "Led the migration of a legacy Flash application to a web " +
              "platform using Angular, TypeScript, Java EE, Hibernate, and " +
              "Microsoft SQL Server.",
          )
          .responsibility(
            "Contributed to CI/CD adoption and developer productivity " +
              "initiatives.",
          )
          .achievement(
            "Established Angular practices that made frontend development " +
              "more scalable and testable.",
          )
          .achievement("Introduced Gradle and cut build times by 60%.")
          .achievement(
            "Introduced Docker for local development and reduced setup " +
              "time from one week to one or two days.",
          )
          .achievement(
            "Helped bring Azure infrastructure and deployment " +
              "configuration under source control.",
          )
          .achievement(
            "Increased sprint velocity from 35 to 75 story points while " +
              "reducing regressions.",
          )
          .achievement(
            "Created a shared package for application standards and tooling.",
          )
          .achievement(
            "Introduced an automated testing framework for CI and QA " +
              "pipelines.",
          )
          .skill(ZSkillKnown.angular()._id)
          .skill(ZSkillKnown.typescript()._id)
          .skill(ZSkillKnown.java()._id)
          .skill(ZSkillKnown.sqlServer()._id)
          .skill(ZSkillKnown.gradle()._id)
          .skill(ZSkillKnown.docker()._id)
          .skill(ZSkillKnown.azure()._id)
          .build(),
      )
      .build();
  }

  /**
   * Collects the positions held at Homecare Homebase.
   *
   * @returns
   *        A new record with the employer, work arrangement and roles.
   */
  public static homecareHomebase(): IZEmployment {
    return new ZEmploymentBuilder()
      .id("homecare-homebase")
      .company(ZCompanyKnown.homecareHomebase())
      .remote()
      .role(
        new ZRoleBuilder()
          .id("homecare-homebase-senior-software-engineer")
          .title("Senior Software Engineer")
          .start("2021-01-01")
          .end("2021-06-01")
          .responsibility(
            "Supported the Private Duty product's migration from " +
              "on-premises software to the cloud using Angular, TypeScript, " +
              "and C# Web API.",
          )
          .achievement(
            "Designed the Angular foundation for a consistent user " +
              "experience across applications.",
          )
          .achievement(
            "Led TypeScript training and mentorship while supporting eight " +
              "successful sprints.",
          )
          .skill(ZSkillKnown.angular()._id)
          .skill(ZSkillKnown.typescript()._id)
          .skill(ZSkillKnown.cSharp()._id)
          .build(),
      )
      .build();
  }

  /**
   * Collects the positions held at aPriori.
   *
   * @returns
   *        A new record with the employer, work arrangement and roles.
   */
  public static apriori(): IZEmployment {
    return new ZEmploymentBuilder()
      .id("apriori")
      .company(ZCompanyKnown.apriori())
      .remote()
      .roles([
        new ZRoleBuilder()
          .id("apriori-senior-software-engineer")
          .title("Senior Software Engineer")
          .start("2021-07-01")
          .end("2023-02-01")
          .responsibility(
            "Joined to launch Customer Admin using React, TypeScript, " +
              "Java, Spring Boot, PostgreSQL, MongoDB, and Redis.",
          )
          .responsibility("Contributed internal tools and scripts in Python.")
          .achievement(
            "Delivered the first major version of Customer Admin on time " +
              "across the frontend, backend, and tooling.",
          )
          .achievement(
            "Cut frontend codebase bloat by 50% and simplified its " +
              "component structure.",
          )
          .achievement(
            "Raised frontend test coverage from 4% to 95% using Jest.",
          )
          .achievement(
            "Delivered a second production application with the updated " +
              "stack in three sprints.",
          )
          .skill(ZSkillKnown.react()._id)
          .skill(ZSkillKnown.typescript()._id)
          .skill(ZSkillKnown.java()._id)
          .skill(ZSkillKnown.spring()._id)
          .skill(ZSkillKnown.postgreSql()._id)
          .skill(ZSkillKnown.mongoDb()._id)
          .skill(ZSkillKnown.redis()._id)
          .skill(ZSkillKnown.python()._id)
          .skill(ZSkillKnown.jest()._id)
          .build(),
        new ZRoleBuilder()
          .id("apriori-principal-software-engineer")
          .title("Principal Software Engineer")
          .start("2023-02-01")
          .end("2024-04-01")
          .responsibility(
            "Co-led a team migrating core product infrastructure to the cloud.",
          )
          .responsibility(
            "Worked across React, TypeScript, Java, Spring Boot, " +
              "PostgreSQL, MongoDB, and Redis, using AWS SNS and SQS for " +
              "event-driven workflows.",
          )
          .achievement(
            "Delivered the Sustainability feature to help customers reduce " +
              "manufacturing waste.",
          )
          .achievement(
            "Co-led customer self-management, reducing support load and " +
              "cutting onboarding from weeks to minutes.",
          )
          .achievement(
            "Built event-driven customer and user cleanup tools with AWS " +
              "SNS and SQS.",
          )
          .achievement(
            "Led Bulk Costing development so customers could process large " +
              "costing batches in parallel.",
          )
          .skill(ZSkillKnown.react()._id)
          .skill(ZSkillKnown.typescript()._id)
          .skill(ZSkillKnown.java()._id)
          .skill(ZSkillKnown.spring()._id)
          .skill(ZSkillKnown.postgreSql()._id)
          .skill(ZSkillKnown.mongoDb()._id)
          .skill(ZSkillKnown.redis()._id)
          .skill(ZSkillKnown.aws()._id)
          .skill(ZSkillKnown.eventDrivenArchitecture()._id)
          .build(),
      ])
      .build();
  }

  /**
   * Collects the positions held at GAF Energy.
   *
   * @returns
   *        A new record with the employer, work arrangement and roles.
   */
  public static gafEnergy(): IZEmployment {
    return new ZEmploymentBuilder()
      .id("gaf-energy")
      .company(ZCompanyKnown.gafEnergy())
      .remote()
      .role(
        new ZRoleBuilder()
          .id("gaf-energy-principal-software-engineer")
          .title("Principal Software Engineer")
          .start("2024-04-01")
          .current()
          .responsibility(
            "Joined to stabilize and accelerate delivery for the Roofer " +
              "Channel of the Partner Portal.",
          )
          .responsibility(
            "Worked across React, Node.js, .NET, and Google Cloud " +
              "Platform, focusing on architecture, developer experience, and " +
              "delivery.",
          )
          .achievement(
            "Helped the team consistently deliver at least 90% of its " +
              "committed sprint velocity.",
          )
          .achievement(
            "Extended the shared frontend library into a full-stack " +
              "internal framework with consistent backend and tooling " +
              "patterns.",
          )
          .achievement(
            "Reduced the design system from more than 3,000 variables to " +
              "about 100 tokens and built components used across frontend " +
              "applications.",
          )
          .achievement(
            "Led delivery of the company's TLS2 milestone, a major Q4 2024 " +
              "to Q1 2025 initiative.",
          )
          .achievement(
            "Mentored junior and mid-level engineers so they could own " +
              "feature areas and participate in architecture decisions.",
          )
          .achievement(
            "Wrote eventing standards that improved production " +
              "observability and telemetry on customer behavior.",
          )
          .skill(ZSkillKnown.react()._id)
          .skill(ZSkillKnown.nodeJs()._id)
          .skill(ZSkillKnown.dotNet()._id)
          .skill(ZSkillKnown.gcp()._id)
          .skill(ZSkillKnown.systemArchitecture()._id)
          .skill(ZSkillKnown.eventDrivenArchitecture()._id)
          .build(),
      )
      .build();
  }
}

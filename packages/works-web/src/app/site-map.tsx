import { ZAvatarImageBuilder, ZRouteBuilder } from "@zthun/fashion-boutique";
import { ZUrlBuilder } from "@zthun/webigail-url";

const ImageAboutMe = "/images/site-map/about-me.png";
const ImageProjects = "/images/site-map/projects.png";
const ImageWorkHistory = "/images/site-map/work-history.png";

/** Default route and card title for the personal profile. */
export const ZRouteAboutMe = new ZRouteBuilder()
  .path("/about-me")
  .avatar(new ZAvatarImageBuilder().src(ImageAboutMe).build())
  .name("About Me")
  .description("Make codebases better, not bigger")
  .build();

/** Route and card title for the project gallery. */
export const ZRouteProjects = new ZRouteBuilder()
  .path("/projects")
  .avatar(new ZAvatarImageBuilder().src(ImageProjects).build())
  .name("Projects")
  .description("Projects I worked on")
  .build();

/** Child route and card title for the work history. */
export const ZEmployment = new ZRouteBuilder()
  .path("employment")
  .avatar(new ZAvatarImageBuilder().src(ImageWorkHistory).build())
  .name("Employment")
  .description("My Work History")
  .build();

/** Pages in sidebar display order. */
export const ZRoutesSiteMap = [ZRouteAboutMe, ZRouteProjects, ZEmployment];

/** GitHub profile linked from the header. */
export const UrlGithub = new ZUrlBuilder().github("zthun").build();
/** LinkedIn profile shared by the header and contact card. */
export const UrlLinkedIn = new ZUrlBuilder().linkedIn("anthony-bonta").build();

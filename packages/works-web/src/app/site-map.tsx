import { ZAvatarImageBuilder, ZRouteBuilder } from "@zthun/fashion-boutique";
import { ZUrlBuilder } from "@zthun/webigail-url";

const ImageAboutMe = "/images/site-map/about-me.png";
const ImageProjects = "/images/site-map/projects.png";
const ImageWorkHistory = "/images/site-map/work-history.png";
const ImageSkills = "/images/site-map/skills.png";

export const ZRouteAboutMe = new ZRouteBuilder()
  .path("/about-me")
  .avatar(new ZAvatarImageBuilder().src(ImageAboutMe).build())
  .name("About Me")
  .description("Make codebases better, not bigger")
  .build();

export const ZRouteProjects = new ZRouteBuilder()
  .path("/projects")
  .avatar(new ZAvatarImageBuilder().src(ImageProjects).build())
  .name("Projects")
  .description("Projects I worked on")
  .build();

export const ZRouteWorkHistory = new ZRouteBuilder()
  .path("work-history")
  .avatar(new ZAvatarImageBuilder().src(ImageWorkHistory).build())
  .name("Work History")
  .description("My Work History")
  .build();

export const ZRouteSkills = new ZRouteBuilder()
  .path("skills")
  .avatar(new ZAvatarImageBuilder().src(ImageSkills).build())
  .name("Skills")
  .description("What I know")
  .build();

export const ZRoutesSiteMap = [
  ZRouteAboutMe,
  ZRouteSkills,
  ZRouteProjects,
  ZRouteWorkHistory,
];

export const UrlGithub = new ZUrlBuilder().github("zthun").build();
export const UrlLinkedIn = new ZUrlBuilder().linkedIn("anthony-bonta").build();

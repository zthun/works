import {
  ZAvatarFontAwesomeBuilder,
  ZAvatarImageBuilder,
  ZRouteBuilder,
} from "@zthun/fashion-boutique";

const ImageAboutMe = "/images/site-map/about-me.png";

export const ZRouteAboutMe = new ZRouteBuilder()
  .path("/about-me")
  .avatar(new ZAvatarImageBuilder().src(ImageAboutMe).build())
  .name("About Me")
  .description("Make codebases better, not bigger")
  .build();

export const ZRouteProjects = new ZRouteBuilder()
  .path("/projects")
  .avatar(new ZAvatarFontAwesomeBuilder().name("diagram-project").build())
  .name("Projects")
  .description("Projects I worked on")
  .build();

export const ZRouteWorkHistory = new ZRouteBuilder()
  .path("work-history")
  .avatar(new ZAvatarFontAwesomeBuilder().name("briefcase").build())
  .name("Work History")
  .description("My Work History")
  .build();

export const ZRoutesSiteMap = [
  ZRouteAboutMe,
  ZRouteProjects,
  ZRouteWorkHistory,
];

export const ZLinkGithub = new ZRouteBuilder().github("zthun").build();

export const ZLinksSiteMap = [ZLinkGithub];

import {
  ZAvatarFontAwesomeBuilder,
  ZRouteBuilder,
} from "@zthun/fashion-boutique";

export const ZRouteAboutMe = new ZRouteBuilder()
  .path("/about-me")
  .avatar(new ZAvatarFontAwesomeBuilder().name("circle-info").build())
  .name("About Me")
  .description("About me and who I am")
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

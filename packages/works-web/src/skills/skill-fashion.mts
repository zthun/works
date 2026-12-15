import { ZFashionBuilder } from "@zthun/fashion-theme";

import { castSkillId } from "./skill-id.mjs";

const colors = {
  typescript: "#87baff",
  javascript: "#f7df68",
  "c-sharp": "#d6a0ff",
  java: "#ffad75",
  sql: "#99cedb",
  html: "#ff997b",
  css: "#90aaff",
  xml: "#efc88e",
  sass: "#f2a6ce",
  python: "#ffe693",
  json: "#ced5de",
  react: "#61dafb",
  dotnet: "#b7a0ff",
  angular: "#ff879d",
  nestjs: "#fc97b6",
  spring: "#a7de78",
  wpf: "#94c3fa",
  bootstrap: "#cfafff",
  vitest: "#c7e777",
  jest: "#eba5b7",
  junit: "#89dbaa",
  mockito: "#b6e697",
  nunit: "#96d1ac",
  nodejs: "#97d58a",
  git: "#ff9f86",
  "visual-studio": "#dbb4eb",
  "visual-studio-code": "#7ecbff",
  "sql-server": "#f5a2a2",
  docker: "#70c4ff",
  vite: "#e0a2ff",
  yarn: "#92dbe9",
  eslint: "#afa8ff",
  mongodb: "#73db9e",
  postgresql: "#95bedf",
  redis: "#ff8e88",
  "module-federation": "#9de3f2",
  karma: "#84dbd1",
  gradle: "#82c9bd",
  aws: "#ffbc57",
  azure: "#6cd5fa",
  gcp: "#99b4ff",
  kubernetes: "#88a4ed",
  "system-architecture": "#f4cc94",
  "platform-architecture": "#a7d9cd",
  "systems-design": "#d3c8ef",
  "event-driven-architecture": "#f4a9d9",
  "test-driven-development": "#7ee3c1",
  "rest-apis": "#b1d5f8",
  "data-structures": "#d9e2a1",
};

/** Maps skill IDs to the colors used for employment chips. */
export const ZSkillFashions = new Map(
  Object.entries(colors).map(([id, foreground]) => [
    castSkillId(id),
    new ZFashionBuilder()
      .name(id)
      .idle({ foreground, contrast: "#111827" })
      .build(),
  ]),
);

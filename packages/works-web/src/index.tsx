import {
  ZFashionThemeContext,
  ZNavigate,
  ZNotFound,
  ZRoute,
  ZRouteMap,
  ZRouter,
} from "@zthun/fashion-boutique";
import theme from "@zthun/fashion-theme-dark";
import React from "react";
import { createRoot } from "react-dom/client";

import { ZAboutMePage } from "./about/about-me-page.js";
import { ZWorksApp } from "./app/app.js";
import {
  ZEmployment,
  ZRouteAboutMe,
  ZRouteProjects,
  ZRouteSkills,
} from "./app/site-map.js";
import { ZEmploymentPage } from "./employment/employment-page.js";
import { ZProjectsPage } from "./projects/projects-page.js";
import { ZSkillsPage } from "./skills/skills-page.js";

const container = createRoot(document.getElementById("zthunworks")!);

container.render(
  <React.StrictMode>
    <ZFashionThemeContext value={theme}>
      <ZRouter>
        <ZRouteMap>
          <ZRoute path="/" element={<ZWorksApp />}>
            <ZRoute path={ZRouteAboutMe.path} element={<ZAboutMePage />} />
            <ZRoute path={ZRouteProjects.path} element={<ZProjectsPage />} />
            <ZRoute path={ZRouteSkills.path} element={<ZSkillsPage />} />
            <ZRoute path={ZEmployment.path} element={<ZEmploymentPage />} />
            <ZRoute path="/" element={<ZNavigate to={ZRouteAboutMe.path} />} />
            <ZRoute path="*" element={<ZNotFound />} />
          </ZRoute>
        </ZRouteMap>
      </ZRouter>
    </ZFashionThemeContext>
  </React.StrictMode>,
);

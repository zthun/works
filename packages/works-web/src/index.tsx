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

import { ZWorksApp } from "./app/app.js";
import { ZProjectsPage } from "./projects/projects-page.js";

const container = createRoot(document.getElementById("zthunworks")!);

container.render(
  <React.StrictMode>
    <ZFashionThemeContext value={theme}>
      <ZRouter>
        <ZRouteMap>
          <ZRoute path="/" element={<ZWorksApp />}>
            <ZRoute path="/projects" element={<ZProjectsPage />} />
            <ZRoute path="/" element={<ZNavigate to={"/projects"} />} />
            <ZRoute path="*" element={<ZNotFound />} />
          </ZRoute>
        </ZRouteMap>
      </ZRouter>
    </ZFashionThemeContext>
  </React.StrictMode>,
);

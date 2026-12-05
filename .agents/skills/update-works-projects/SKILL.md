---
name: update-works-projects
description: >
  Update the list of known projects to showcase them on the projects page.
---

# Update works projects

In the packages/works-web/src/projects/project.mts file, you'll find a class called ZProjectKnown which constructs a list of all the projects  that should be showcased in this application.  Your scope is to generate a friendly description and avatar for the project.

## Instructions

1. Look for any projects with a @ZTag attribute.
1. The github repository link should exist in the comment of the static method somewhere.  
1. Lookup that github's readme and create a summary description of what the project is if one is not already set.  If you see a .description
   setter already, feel free to update the description if the description is not accurate.
1. Generate an icon for the project based on your understand and place the icon in packages/works-web/public/images/project
// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  build: {
    assets: 'static'
  },
  //Deploy normal project
  base: '/repo-128/',
  site: 'https://mySuperCoolProjects.github.io/repo-128/'

  //Deploy 20 Projects
  // base: '/20-projects-with-css/',
  // site: 'https://mySuperCoolProjects.github.io/20-projects-with-css/'

  //Localhost
  // site: 'http://localhost:4321/'
});

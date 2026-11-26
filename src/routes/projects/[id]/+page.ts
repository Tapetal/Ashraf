import { error } from '@sveltejs/kit';
import { projects, projectCaseStudies } from '$lib/utils/data';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
  const project = projects.find((item) => item.id === params.id);
  const study = projectCaseStudies[params.id];

  if (!project || !study) {
    error(404, 'Project case study not found');
  }

  return { project, study };
};

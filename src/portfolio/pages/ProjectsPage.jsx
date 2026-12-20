import { projects } from '../data/content';
import Projects from '../components/Projects';

const ProjectsPage = () => {
  return (
    <Projects projects={projects} />
  );
};

export default ProjectsPage;

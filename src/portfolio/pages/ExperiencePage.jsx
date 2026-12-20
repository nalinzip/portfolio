import { experiences } from '../data/content';
import Experience from '../components/Experience';

const ExperiencePage = () => {
  return (
    <Experience experiences={experiences} />
  );
};

export default ExperiencePage;

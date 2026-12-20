import { extracurriculars } from '../data/content';
import Extracurriculars from '../components/Extracurriculars';

const ActivitiesPage = () => {
  return (
    <Extracurriculars extracurriculars={extracurriculars} />
  );
};

export default ActivitiesPage;

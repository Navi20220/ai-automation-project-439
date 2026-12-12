import { getFiles } from './directory.js';

const countFiles = (files) => files.length;

const runFiles = ({ directory }) => {
  const files = getFiles(directory);

  console.log(`Файлов найдено: ${countFiles(files)}`);
};

export default runFiles;
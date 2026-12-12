import { getFiles } from './directory.js';
import { classifyFile } from './classification.js';

const countFiles = (files) => files.length;

const getSummary = (files) => ({
  total: countFiles(files),
  table: files.filter((file) => file.type === 'table').length,
  text: files.filter((file) => file.type === 'text').length,
  unparseable: files.filter((file) => file.type === 'unparseable').length,
  document: files.filter((file) => file.status === 'document').length,
  manual: files.filter((file) => file.status === 'manual').length,
  foreign: files.filter((file) => file.status === 'foreign').length,
});

const runFiles = ({ directory }) => {
  const files = getFiles(directory).map(classifyFile);
  const summary = getSummary(files);

  console.log(`Файлов найдено: ${summary.total}`);

  console.log(
    `Табличных документов: ${summary.table}, текстовых: ${summary.text}, непарсимых: ${summary.unparseable}`,
  );

  console.log(
    `Документов: ${summary.document}, требуют ручного разбора: ${summary.manual}, посторонних: ${summary.foreign}`,
  );
};

export default runFiles;
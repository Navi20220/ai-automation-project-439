import { getFiles } from './directory.js';
import { classifyFile } from './classification.js';
import { findDuplicates } from './duplicates.js';

const countFiles = (files) => files.length;

const getSummary = (files) => {
  const duplicates = files.filter((file) => file.duplicateOf !== '');

  const duplicateGroups = new Set(
    duplicates.map((file) => file.duplicateOf),
  );

  return {
    total: countFiles(files),
    table: files.filter((file) => file.type === 'table').length,
    text: files.filter((file) => file.type === 'text').length,
    unparseable: files.filter(
      (file) => file.type === 'unparseable',
    ).length,
    document: files.filter((file) => file.status === 'document').length,
    manual: files.filter((file) => file.status === 'manual').length,
    foreign: files.filter((file) => file.status === 'foreign').length,
    duplicates: duplicates.length,
    groups: duplicateGroups.size,
  };
};

const runFiles = ({ directory }) => {
  const classifiedFiles = getFiles(directory).map(classifyFile);
  const files = findDuplicates(classifiedFiles);
  const summary = getSummary(files);

  console.log(`Файлов найдено: ${summary.total}`);

  console.log(
    `Табличных документов: ${summary.table}, текстовых: ${summary.text}, непарсимых: ${summary.unparseable}`,
  );

  console.log(
    `Документов: ${summary.document}, требуют ручного разбора: ${summary.manual}, посторонних: ${summary.foreign}`,
  );

  console.log(
    `Дубликатов найдено: ${summary.duplicates} в ${summary.groups} группах`,
  );
};

export default runFiles;
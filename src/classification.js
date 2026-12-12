const tableExtensions = ['.csv', '.json'];
const textExtensions = ['.txt', '.md', ''];

const documentExtensions = [
  '.csv',
  '.json',
  '.txt',
  '.md',
  '.pdf',
  '.jpg',
  '.jpeg',
  '.xlsx',
];

const systemNames = ['.DS_Store', 'Thumbs.db', 'desktop.ini'];

const getType = (extension) => {
  if (tableExtensions.includes(extension)) {
    return 'table';
  }

  if (textExtensions.includes(extension)) {
    return 'text';
  }

  return 'unparseable';
};

const getStatus = ({ name, extension, size, type }) => {
  if (systemNames.includes(name)) {
    return 'foreign';
  }

  if (size === 0) {
    return 'foreign';
  }

  if (extension !== '' && !documentExtensions.includes(extension)) {
    return 'foreign';
  }

  if (type === 'unparseable') {
    return 'manual';
  }

  return 'document';
};

export const classifyFile = (file) => {
  const extension = file.extension.toLowerCase();
  const type = getType(extension);
  const status = getStatus({ ...file, extension, type });

  return { ...file, type, status };
};
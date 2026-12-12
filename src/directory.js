import { readdirSync, statSync } from 'node:fs';
import path from 'node:path';

export const getFiles = (directory) => {
  const entries = readdirSync(directory, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile())
    .map(({ name }) => {
      const filePath = path.join(directory, name);

      return {
        path: filePath,
        name,
        extension: path.extname(name),
        size: statSync(filePath).size,
      };
    });
};
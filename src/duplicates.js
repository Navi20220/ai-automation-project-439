import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const normalizeName = (name) => {
  const lowerName = name.toLowerCase();
  const extension = path.extname(lowerName);
  const baseName = path.basename(lowerName, extension);

  const normalizedBase = baseName
    .replace(/^копия /u, '')
    .replace(/ \(\d+\)$/u, '');

  return normalizedBase + extension;
};

const getHash = (filePath) => {
  const content = readFileSync(filePath);

  return createHash('sha256').update(content).digest('hex');
};

export const findDuplicates = (files) => {
  const filesByPath = new Map(
    files.map((file) => [file.path, file]),
  );

  const sortedPaths = [...filesByPath.keys()].sort();
  const primaries = [];

  return sortedPaths.map((filePath) => {
    const file = filesByPath.get(filePath);
    const hash = getHash(filePath);
    const normalizedName = normalizeName(file.name);

    const primary = primaries.find(
      (candidate) => candidate.hash === hash
        || candidate.normalizedName === normalizedName,
    );

    const result = {
      ...file,
      hash,
      normalizedName,
      duplicateOf: primary ? primary.path : '',
    };

    if (!primary) {
      primaries.push(result);
    }

    return result;
  });
};
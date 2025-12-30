import { Repository } from '@database/types';
import { db } from '@database/db';

export const getRepositoriesFromDb = () =>
  db.getAllSync<Repository>('SELECT * FROM Repository');

export const isRepoUrlDuplicated = (repoUrl: string) =>
  (db.getFirstSync<{ isDuplicated: number }>(
    'SELECT COUNT(*) as isDuplicated FROM Repository WHERE url = ?',
    repoUrl,
  )?.isDuplicated || 0) > 0;

export const createRepository = (repoUrl: string, name?: string) =>
  db.runSync('INSERT INTO Repository (url, name) VALUES (?, ?)', repoUrl, name);

export const deleteRepositoryById = (id: number) =>
  db.runSync('DELETE FROM Repository WHERE id = ?', id);

export const updateRepository = (id: number, url: string, name?: string) =>
  db.runSync('UPDATE Repository SET url = ?, name = ? WHERE id = ?', url, name, id);

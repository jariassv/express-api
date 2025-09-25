import { z } from 'zod';
import * as UsersRepo from '../repositories/users.repository.js';

export const newUserSchema = z.object({
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  email: z.string().email(),
});

export type User = UsersRepo.User;
export type NewUser = z.infer<typeof newUserSchema>;

export async function listUsers() {
  return UsersRepo.findAll();
}

export async function getUserById(id: number) {
  if (!Number.isFinite(id)) return null;
  return UsersRepo.findById(id);
}

export async function createUser(data: unknown) {
  const parsed = newUserSchema.parse(data);
  return UsersRepo.insert(parsed);
}

export async function updateUser(id: number, data: unknown) {
  if (!Number.isFinite(id)) return null;
  const parsed = newUserSchema.parse(data);
  return UsersRepo.update(id, parsed);
}

export async function deleteUser(id: number) {
  if (!Number.isFinite(id)) return false;
  return UsersRepo.removeById(id);
}



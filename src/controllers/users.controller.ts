import type { Request, Response, NextFunction } from 'express';
import * as UsersService from '../services/users.service.js';

export async function listUsers(_req: Request, res: Response, next: NextFunction) {
  try {
    const users = await UsersService.listUsers();
    res.json(users);
  } catch (err) { next(err); }
}

export async function getUserById(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const user = await UsersService.getUserById(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) { next(err); }
}

export async function createUser(req: Request, res: Response, next: NextFunction) {
  try {
    const created = await UsersService.createUser(req.body);
    res.status(201).json(created);
  } catch (err) { next(err); }
}

export async function updateUser(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const updated = await UsersService.updateUser(id, req.body);
    if (!updated) return res.status(404).json({ message: 'User not found' });
    res.json(updated);
  } catch (err) { next(err); }
}

export async function deleteUser(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const ok = await UsersService.deleteUser(id);
    if (!ok) return res.status(404).json({ message: 'User not found' });
    res.status(204).send();
  } catch (err) { next(err); }
}



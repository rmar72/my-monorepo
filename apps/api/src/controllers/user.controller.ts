import { Request, Response } from "express";
import { User } from "../models/user.model";
import type { UserDTO } from "@common";

export async function getUsers(_: Request, res: Response) {
  const users = await User.find();
  res.json(users);
}

export async function getUser(req: Request, res: Response) {
  const user = await User.findById(req.params.id);
  res.json(user);
}

export async function createUser(req: Request, res: Response) {
  const user = await User.create(req.body);
  res.status(201).json(user);
}

export async function updateUser(req: Request, res: Response) {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(user);
}

export async function deleteUser(req: Request, res: Response) {
  await User.findByIdAndDelete(req.params.id);
  res.status(204).end();
}

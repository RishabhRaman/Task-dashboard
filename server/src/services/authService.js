import bcrypt from 'bcryptjs';
import { ApiError } from '../utils/ApiError.js';
import { User } from '../models/User.js';

export async function signup({ name, email, password }) {
  const existing = await User.findOne({ email }).select('_id');
  if (existing) throw new ApiError(409, 'Email is already in use');

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash });

  return user;
}

export async function login({ email, password }) {
  const user = await User.findOne({ email });
  if (!user) throw new ApiError(401, 'Invalid email or password');

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new ApiError(401, 'Invalid email or password');

  return user;
}



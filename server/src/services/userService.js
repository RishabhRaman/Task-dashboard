import { ApiError } from '../utils/ApiError.js';
import { User } from '../models/User.js';

export async function getProfile(userId) {
  const user = await User.findById(userId).select('_id name email createdAt updatedAt');
  if (!user) throw new ApiError(404, 'User not found');
  return user;
}

export async function updateProfile(userId, { name, email }) {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, 'User not found');

  if (name !== undefined) user.name = name;
  if (email !== undefined) user.email = email;

  await user.save();
  return await getProfile(userId);
}



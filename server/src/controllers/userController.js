import { getProfile, updateProfile } from '../services/userService.js';

export async function getMeController(req, res) {
  const profile = await getProfile(req.user.sub);
  return res.status(200).json({ user: profile });
}

export async function updateMeController(req, res) {
  const profile = await updateProfile(req.user.sub, req.body);
  return res.status(200).json({ user: profile });
}



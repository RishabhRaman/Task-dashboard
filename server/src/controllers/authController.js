import { signup, login } from '../services/authService.js';
import { signAccessToken } from '../services/tokenService.js';

export async function signupController(req, res) {
  const user = await signup(req.body);
  const token = signAccessToken(user._id.toString());

  return res.status(201).json({
    token,
    user: { id: user._id, name: user.name, email: user.email },
  });
}

export async function loginController(req, res) {
  const user = await login(req.body);
  const token = signAccessToken(user._id.toString());

  return res.status(200).json({
    token,
    user: { id: user._id, name: user.name, email: user.email },
  });
}



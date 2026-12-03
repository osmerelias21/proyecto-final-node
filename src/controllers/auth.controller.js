import * as authService from '../services/auth.service.js';

export const login = (req, res) => {
  try {
    const { email, password } = req.body;
    const result = authService.authenticateUser(email, password);
    res.status(200).json(result);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};
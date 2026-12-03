import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const DEFAULT_USER = {
  email: 'admin@admin.com',
  password: '123456',
  role: 'admin',
};

export const authenticateUser = (email, password) => {
  if (!email || !password) {
    const error = new Error('Debe ingresar email y contraseña');
    error.status = 400;
    throw error;
  }

  if (email !== DEFAULT_USER.email || password !== DEFAULT_USER.password) {
    const error = new Error('Credenciales inválidas');
    error.status = 401;
    throw error;
  }

  const token = jwt.sign(
    { email: DEFAULT_USER.email, role: DEFAULT_USER.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  return { token };
};
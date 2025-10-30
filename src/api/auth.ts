// src/api/auth.ts
import type { User, UserRole } from '../types/user';

const AUTH_API_URL = 'YOUR_AUTH_API_URL/login'; 

interface LoginResponse {
  token: string;
  user: User;
}

/**
 * Simulasi atau Panggilan API Login
 * @param email - Email pengguna
 * @param password - Password pengguna
 * @returns Token dan data pengguna jika berhasil
 */
export const apiLogin = async (email: string, password: string): Promise<LoginResponse> => {
  // --- REAL API CALL (Contoh) ---
  /*
  const response = await fetch(AUTH_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Login failed');
  }

  return response.json();
  */
  
  // --- SIMULASI MOCK DATA ---
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === 'admin@cafe.com' && password === 'password') {
        const mockUser: User = {
          id: 'u1',
          name: 'Admin Utama',
          email: email,
          role: 'admin',
        };
        resolve({
          token: 'mock-jwt-token-admin-12345',
          user: mockUser,
        });
      } else if (email === 'kasir@cafe.com' && password === 'password') {
        const mockUser: User = {
          id: 'u2',
          name: 'Kasir Shift Pagi',
          email: email,
          role: 'kasir',
        };
        resolve({
          token: 'mock-jwt-token-kasir-67890',
          user: mockUser,
        });
      } else {
        reject(new Error('Email atau Password salah'));
      }
    }, 1000); // Simulasi waktu loading 1 detik
  });
};

export const apiLogout = () => {
  // Dalam kasus nyata, mungkin ada API untuk membatalkan token (revoke token)
  console.log('User logged out via API.');
};
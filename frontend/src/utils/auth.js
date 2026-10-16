const BASE_URL = import.meta.env.VITE_API_URL
  || 'http://localhost:3000';

const checkResponse = (res) => {
  if (res.ok) {
    return res.json();
  }

  return res.json()
    .then((data) => {
      const error = new Error(data.message || 'Error en la solicitud');
      error.status = res.status;
      return Promise.reject(error);
    });
};

export const register = (email, password) => {
  return fetch(`${BASE_URL}/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      password,
    }),
  }).then(checkResponse);
};

export const authorize = (email, password) => {
  return fetch(`${BASE_URL}/signin`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      password,
    }),
  }).then(checkResponse);
};

export const checkToken = (token) => {
  return fetch(`${BASE_URL}/users/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then(checkResponse);
};
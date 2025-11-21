'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  button,
  headerContainer,
  loginBox,
  page,
  subtitle,
  title,
} from './LoginPage.css';
import { form } from '@/components/ui/Input/Input.css';
import Input from '@/components/ui/Input/Input';

export function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch(`/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        credentials: 'include',
      });

      if (res.ok) {
        router.push('/');
      } else {
        console.error('Login failed:', await res.text());
        // TODO: add toast
        if (res.status === 401) {
          setError('Wrong email or password');
        } else {
          setError('Something went wrong. Please contact developer');
        }
      }
    } catch (error) {
      console.error('Login failed:', error);
      // TODO: add toast
    }
  };

  return (
    <div className={page}>
      <div className={loginBox}>
        <div className={headerContainer}>
          <h1 className={title}>Login</h1>
          <p className={subtitle}>Enter your details below to login</p>
        </div>

        <form onSubmit={handleLogin} className={form}>
          <Input
            placeholder={'serhii.ocheretenko@skelar.tech'}
            label={'Email'}
            value={email}
            onChange={(value) => {
              setError('');
              setEmail(value);
            }}
            type={'email'}
            error={!!error}
          />

          <Input
            placeholder={'********'}
            label={'Password'}
            value={password}
            onChange={(value) => {
              setError('');
              setPassword(value);
            }}
            type={'password'}
            helperText={error}
            error={!!error}
          />

          <button
            type="submit"
            className={button}
            disabled={!email || !password}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

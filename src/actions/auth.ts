'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

type AuthState = { error: string } | null;

export const loginAction = async (
  _prevState: AuthState,
  formData: FormData
): Promise<AuthState> => {
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  });

  if (error) {
    return {
      error: '이메일 또는 비밀번호가 올바르지 않습니다.',
    };
  }

  redirect('/');
};

export const signUpAction = async (
  _prevState: AuthState,
  formData: FormData
): Promise<AuthState> => {
  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  });

  if (error) {
    const messages: Record<string, string> = {
      user_already_exists: '이미 가입된 이메일입니다.',
      weak_password: '비밀번호는 문자와 숫자를 포함해 6자 이상 입력해주세요.',
    };

    return {
      error:
        (error.code && messages[error.code]) ??
        '회원가입에 실패했습니다. 다시 시도해주세요.',
    };
  }

  redirect('/');
};

export const guestLoginAction = async (
  _prevState: AuthState
): Promise<AuthState> => {
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: 'guest@ticky.dev',
    password: process.env.GUEST_PASSWORD!,
  });

  if (error) {
    console.error('게스트 로그인 실패:', error.message);

    return {
      error: '게스트 로그인에 실패했습니다. 다시 시도해주세요.',
    };
  }

  redirect('/');
};

export const logoutAction = async () => {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut({ scope: 'local' });

  if (error) {
    console.error('로그아웃 실패:', error.message);
    return;
  }

  redirect('/login');
};

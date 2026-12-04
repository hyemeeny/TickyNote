'use client';

import { useActionState } from 'react';
import styled from 'styled-components';
import { signUpAction } from '@/actions/auth';
import { TickyInput } from '@/components/TickyInput';
import Button from '@/components/Button';
import Loading from '@/components/Loading';
import AuthLink from '@/components/AuthLink';
import FormMessage from '@/components/FormMessage';

const SignUpPage = () => {
  const [state, formAction, isPending] = useActionState(signUpAction, null);

  return (
    <>
      <StyledForm action={formAction}>
        <TickyInput name="email" type="email" required />
        <TickyInput name="password" type="password" required minLength={6} />
        {state?.error && <FormMessage>{state.error}</FormMessage>}
        <Button type="submit">{isPending ? <Loading /> : '회원가입'}</Button>
      </StyledForm>

      <AuthLink href="/login">로그인하러 가기</AuthLink>
    </>
  );
};

export default SignUpPage;

const StyledForm = styled.form`
  display: grid;
  gap: 0.5rem;
`;

'use client';

import { useActionState } from 'react';
import { loginAction, guestLoginAction } from '@/actions/auth';
import styled from 'styled-components';
import { TickyInput } from '@/components/TickyInput';
import Button from '@/components/Button';
import Loading from '@/components/Loading';
import AuthLink from '@/components/AuthLink';
import FormMessage from '@/components/FormMessage';

const LoginPage = () => {
  const [state, formAction, isPending] = useActionState(loginAction, null);
  const [guestState, guestFormAction, guestIsPending] = useActionState(
    guestLoginAction,
    null
  );

  return (
    <>
      <StyledFormWrap>
        <StyledForm action={formAction}>
          <TickyInput name="email" type="email" required />
          <TickyInput name="password" type="password" required />
          {state?.error && <FormMessage>{state.error}</FormMessage>}
          <Button type="submit">{isPending ? <Loading /> : '로그인'}</Button>
        </StyledForm>

        <StyledForm action={guestFormAction}>
          {guestState?.error && <FormMessage>{guestState.error}</FormMessage>}
          <Button type="submit" $variant="secondary">
            {guestIsPending ? <Loading /> : '게스트로 둘러보기'}
          </Button>
        </StyledForm>
      </StyledFormWrap>

      <AuthLink href="/signup">회원가입하러 가기</AuthLink>
    </>
  );
};

export default LoginPage;

const StyledFormWrap = styled.div`
  display: grid;
  gap: 0.5rem;
`;

const StyledForm = styled.form`
  display: grid;
  gap: 0.5rem;
`;

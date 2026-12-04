'use client';

import { useRouter } from 'next/navigation';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  useCreateTicky,
  useUpdateTicky,
  useDeleteTicky,
} from '@/hooks/useTicky';
import { FormData, TickyFormProps } from '@/types/ticky';
import { schema } from '@/schemas/schema';
import { flexColStart, flexRowBetween, flexRowEnd } from '@/styles/mixins';
import { TickyInput, TickyTextarea } from '@/components/TickyInput';
import styled from 'styled-components';
import Button from '@/components/Button';
import { useEffect } from 'react';

const TickyForm = ({ mode, defaultValues, id }: TickyFormProps) => {
  const router = useRouter();
  const createTicky = useCreateTicky();
  const updateTicky = useUpdateTicky();
  const deleteTicky = useDeleteTicky();
  const isPending =
    createTicky.isPending || updateTicky.isPending || deleteTicky.isPending;

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues,
    mode: 'onChange',
  });

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  const onSubmit: SubmitHandler<FormData> = (data) => {
    if (mode === 'create') {
      createTicky.mutate(data, {
        onSuccess: () => router.push('/'),
      });
    } else if (mode === 'edit' && id) {
      updateTicky.mutate(
        { id, ...data },
        { onSuccess: () => router.push('/') }
      );
    }
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('이 노트를 삭제할까요? 삭제하면 되돌릴 수 없습니다.')) {
      return;
    }
    deleteTicky.mutate(id, { onSuccess: () => router.push('/') });
  };

  return (
    <StyledForm onSubmit={handleSubmit(onSubmit)}>
      <StyledInputWrap>
        <TickyInput
          id="title"
          type="text"
          placeholder="노트 제목을 입력해주세요."
          {...register('title')}
          errors={errors.title}
        />
        <TickyTextarea
          id="description"
          placeholder="노트 내용을 입력해주세요."
          {...register('description')}
          errors={errors.description}
        />
      </StyledInputWrap>
      <StyledButtonWrap $hasDelete={!!id}>
        {id && (
          <Button
            $variant="danger"
            onClick={() => handleDelete(id)}
            disabled={isPending}
          >
            삭제
          </Button>
        )}
        <div>
          <Button type="submit" disabled={!isValid || isPending}>
            {mode === 'create' ? '추가' : '수정'}
          </Button>
          <Button $variant="secondary" onClick={() => router.push('/')}>
            취소
          </Button>
        </div>
      </StyledButtonWrap>
    </StyledForm>
  );
};

export default TickyForm;

const StyledForm = styled.form`
  width: 100%;
`;

const StyledInputWrap = styled.div`
  ${flexColStart}
  gap: 1rem;
`;

const StyledButtonWrap = styled.div<{ $hasDelete?: boolean }>`
  ${({ $hasDelete }) => ($hasDelete ? flexRowBetween : flexRowEnd)};
  margin-top: 1.5rem;

  & > div {
    display: flex;
    gap: 0.5rem;
  }
`;

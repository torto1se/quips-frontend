import { toast } from '@/components/ui';
import { auth } from '@/features/auth/api';
import { ApiError } from '@/lib/api/client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

export const useLogout = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation<{ message: string }, ApiError, void>({
    mutationFn: () => auth.logout(),
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.setQueryData(['user'], null);
      router.push('/');
      router.refresh();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};

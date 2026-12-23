import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { getPins, setPin } from '@/lib/pins.functions'

export function usePins() {
  const queryClient = useQueryClient()
  const { data: pins = [], isPending } = useQuery({ queryKey: ['pins'], queryFn: () => getPins() })

  const mutation = useMutation({
    mutationFn: (data: { subject: string; pinned: boolean }) => setPin({ data }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['pins'] }),
  })

  return {
    pins,
    isBusy: isPending || mutation.isPending,
    toggle: (subject: string) => mutation.mutate({ subject, pinned: !pins.includes(subject) }),
  }
}

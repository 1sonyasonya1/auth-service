import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

import { verificationService } from '../services'
import { useRouter } from 'next/navigation'

export function useVerificationMutation() {
	const router = useRouter()

	const { mutate: verification } = useMutation({
		mutationKey: ['new verifiation'],
		mutationFn: (token: string | null) =>
			verificationService.newVerification(token),
		onSuccess() {
			toast.success('очта успешно подтверждена')
			router.push('dashboard/settings')
		},
		onError() {
			router.push('/auth/login')
		}
	})

	return { verification }
}

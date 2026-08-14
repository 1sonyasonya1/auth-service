
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

import { toastMessageHandler } from '@/shared/utils'

import { TypeNewPasswordSchema } from '../schemes'
import { passwordRecoveryService } from '../services/password-recovery.services'
import { useRouter, useSearchParams } from 'next/navigation'

export function useNewPasswordMutation() {
	const router = useRouter()
	const searchParams = useSearchParams()

	const token = searchParams.get('token')

	const {mutate: newPassword, isPending: isLoadingNew} = useMutation({

		mutationKey: ['new password'],
		mutationFn: ({
			values,
			recaptcha
		}: {
			values: TypeNewPasswordSchema
			recaptcha: string
		}) => passwordRecoveryService.new(values, token, recaptcha),
		onSuccess() {
			toast.success('Пароль успешно изменен', {
                description: 'Теперь вы можете зайти в свой аккаунт.'
            })
			router.push('dashboard/settings')
		},
		onError(error) {
			toastMessageHandler(error)
		}
	})

    return {newPassword, isLoadingNew}
}

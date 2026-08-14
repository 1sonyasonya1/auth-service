import { z } from 'zod'

export const ResetPasswordSchema = z.object({
	password: z.string().min(6, {
		message: 'Пароль минимум 6 символов'
	})
})


export type TypeResetPasswordSchema = z.infer<typeof ResetPasswordSchema>
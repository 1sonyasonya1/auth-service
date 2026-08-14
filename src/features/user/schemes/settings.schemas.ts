import { z } from 'zod'

export const SettingSchema = z.object({
	name: z.string().min(1, {
		message: 'Введите имя'
	}),
	email: z.email({
		message: 'Некорректная почта'
	}),
	isTwoFactorEnabled: z.boolean()
})

export type TypeSettingsSchema = z.infer<typeof SettingSchema>

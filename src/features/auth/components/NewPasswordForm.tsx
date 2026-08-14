'use client'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTheme } from 'next-themes'
import { useState } from 'react'
import ReCAPTCHA from 'react-google-recaptcha'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { Button, Field, FieldError, FieldLabel } from '@/shared/components/ui'
import { Input } from '@/shared/components/ui'

import { useNewPasswordMutation } from '../hooks'
import { NewPasswordSchema, TypeNewPasswordSchema } from '../schemes'
import { AuthWrapper } from './AuthWrapper'

export function NewPasswordForm() {
	const { theme } = useTheme()
	const [recaptchaValue, setRecaptchaValue] = useState<string | null>(null)

	const form = useForm<TypeNewPasswordSchema>({
		resolver: zodResolver(NewPasswordSchema),
		defaultValues: {
			password: ''
		}
	})

	const { newPassword, isLoadingNew } = useNewPasswordMutation()

	const onSubmit = (values: TypeNewPasswordSchema) => {
		if (recaptchaValue) {
			newPassword({ values, recaptcha: recaptchaValue })
		} else {
			toast.error('Пожалуйста, завершите reCAPTCHA')
		}
	}

	return (
		<AuthWrapper
			heading='Новый пароль'
			description='Придумайте новый пароль для вашего аккаунта'
			backButtonLabel='Войти в аккаунт'
			backButtonHref='/auth/login'
		>
			<form
				onSubmit={form.handleSubmit(onSubmit)}
				className='grid gap-2 space-y-2'
			>
				<Controller
					control={form.control}
					name='password'
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel>Пароль</FieldLabel>
							<Input
								disabled={isLoadingNew}
								{...field}
								type='password'
								placeholder='******'
								aria-invalid={fieldState.invalid}
							></Input>
							{fieldState.invalid && (
								<FieldError
									errors={[fieldState.error]}
								></FieldError>
							)}
						</Field>
					)}
				></Controller>
				<div className='flex justify-center'>
					<ReCAPTCHA
						sitekey={
							process.env.GOOGLE_RECAPTCHA_SITE_KEY as string
						}
						onChange={setRecaptchaValue}
						theme={theme === 'light' ? 'light' : 'dark'}
					/>
				</div>
				<Button type='submit' disabled={isLoadingNew}>
					Продолжить
				</Button>
			</form>
		</AuthWrapper>
	)
}

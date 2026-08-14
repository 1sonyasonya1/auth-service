'use client'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTheme } from 'next-themes'
import { useState } from 'react'
import ReCAPTCHA from 'react-google-recaptcha'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { Button, Field, FieldError, FieldLabel } from '@/shared/components/ui'
import { Input } from '@/shared/components/ui'

import { useResetPasswordMutation } from '../hooks'
import { ResetPasswordSchema, TypeResetPasswordSchema } from '../schemes'
import { AuthWrapper } from './AuthWrapper'

export function ResetPasswordForm() {
	const { theme } = useTheme()
	const [recaptchaValue, setRecaptchaValue] = useState<string | null>(null)

	const form = useForm<TypeResetPasswordSchema>({
		resolver: zodResolver(ResetPasswordSchema),
		defaultValues: {
			email: ''
		}
	})

	const { reset, isLoadingReset } = useResetPasswordMutation()

	const onSubmit = (values: TypeResetPasswordSchema) => {
		if (recaptchaValue) {
			reset({ values, recaptcha: recaptchaValue })
		} else {
			toast.error('Пожалуйста, завершите reCAPTCHA')
		}
	}

	return (
		<AuthWrapper
			heading='Сброс пароля'
			description='Для сброса пароля введите свою почту'
			backButtonLabel='Войти в аккаунт'
			backButtonHref='/auth/login'
		>
			<form
				onSubmit={form.handleSubmit(onSubmit)}
				className='grid gap-2 space-y-2'
			>
				<Controller
					control={form.control}
					name='email'
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel>Email</FieldLabel>
							<Input
								disabled={isLoadingReset}
								{...field}
								type='email'
								placeholder='sonya@example.com'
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
				<Button type='submit' disabled={isLoadingReset}>
					Сбросить
				</Button>
			</form>
		</AuthWrapper>
	)
}

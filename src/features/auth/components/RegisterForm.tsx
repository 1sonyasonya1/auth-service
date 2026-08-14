'use client'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTheme } from 'next-themes'
import { useState } from 'react'
import ReCAPTCHA from 'react-google-recaptcha'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { Button, Field, FieldError, FieldLabel } from '@/shared/components/ui'
import { Input } from '@/shared/components/ui'

import { useRegisterMutation } from '../hooks'
import { RegisterSchema, TypeRegisterSchema } from '../schemes'
import { AuthWrapper } from './AuthWrapper'

export function RegisterForm() {
	const { theme } = useTheme()
	const [recaptchaValue, setRecaptchaValue] = useState<string | null>(null)
	const form = useForm<TypeRegisterSchema>({
		resolver: zodResolver(RegisterSchema),
		defaultValues: {
			name: '',
			email: '',
			password: '',
			passwordRepeat: ''
		}
	})

	const { register, isLoadingRegister } = useRegisterMutation()

	const onSubmit = (values: TypeRegisterSchema) => {
		if (recaptchaValue) {
			register({ values, recaptcha: recaptchaValue })
		} else {
			toast.error('Пожалуйста, завершите reCAPTCHA')
		}
	}

	return (
		<AuthWrapper
			heading='Регистрация'
			description='Чтобы войти на сайт введите ваш email и пароль'
			backButtonLabel='Уже есть аккаунт? Войти'
			backButtonHref='/auth/login'
			isShowSocial
		>
			<form
				onSubmit={form.handleSubmit(onSubmit)}
				className='grid gap-2 space-y-2'
			>
				<Controller
					control={form.control}
					name='name'
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel>Имя</FieldLabel>
							<Input
								disabled={isLoadingRegister}
								{...field}
								placeholder='Соня'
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
				<Controller
					control={form.control}
					name='email'
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel>Email</FieldLabel>
							<Input
								disabled={isLoadingRegister}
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
				<Controller
					control={form.control}
					name='password'
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel>Пароль</FieldLabel>
							<Input
								disabled={isLoadingRegister}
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
				<Controller
					control={form.control}
					name='passwordRepeat'
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel>Повторите пароль</FieldLabel>
							<Input
								disabled={isLoadingRegister}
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
				<Button type='submit' disabled={isLoadingRegister}>
					Создать аккаунт
				</Button>
			</form>
		</AuthWrapper>
	)
}

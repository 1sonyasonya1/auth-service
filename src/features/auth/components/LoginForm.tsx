'use client'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTheme } from 'next-themes'
import Link from 'next/link'
import { useState } from 'react'
import ReCAPTCHA from 'react-google-recaptcha'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { Button, Field, FieldError, FieldLabel } from '@/shared/components/ui'
import { Input } from '@/shared/components/ui'

import { useLoginMutation } from '../hooks'
import { LoginSchema, TypeLoginSchema } from '../schemes'
import { AuthWrapper } from './AuthWrapper'

export function LoginForm() {
	const { theme } = useTheme()
	const [recaptchaValue, setRecaptchaValue] = useState<string | null>(null)
	const [isShowTwoFactor, setIsShowTwoFactor] = useState(false)

	const form = useForm<TypeLoginSchema>({
		resolver: zodResolver(LoginSchema),
		defaultValues: {
			email: '',
			password: ''
		}
	})

	const { login, isLoadingLogin } = useLoginMutation(setIsShowTwoFactor)

	const onSubmit = (values: TypeLoginSchema) => {
		if (recaptchaValue) {
			login({ values, recaptcha: recaptchaValue })
		} else {
			toast.error('Пожалуйста, завершите reCAPTCHA')
		}
	}

	return (
		<AuthWrapper
			heading='Войти'
			description='Чтобы войти на сайт введите ваш email и пароль'
			backButtonLabel='Еще нет аккаунта? Регистрация'
			backButtonHref='/auth/register'
			isShowSocial
		>
			<form
				onSubmit={form.handleSubmit(onSubmit)}
				className='grid gap-2 space-y-2'
			>
				{isShowTwoFactor && (
					<Controller
						control={form.control}
						name='code'
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel>Код</FieldLabel>
								<Input
									disabled={isLoadingLogin}
									{...field}
									placeholder='123456'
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
				)}
				{!isShowTwoFactor && (
					<>
						<Controller
							control={form.control}
							name='email'
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel>Email</FieldLabel>
									<Input
										disabled={isLoadingLogin}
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
									<div className='item-center flex justify-between'>
										<FieldLabel>Пароль</FieldLabel>
										<Link
											href='/auth/reset-password'
											className='ml-auto inline-block text-sm underline'
										>
											Забыли пароль?
										</Link>
									</div>
									<Input
										disabled={isLoadingLogin}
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
					</>
				)}
				<div className='flex justify-center'>
					<ReCAPTCHA
						sitekey={
							process.env.GOOGLE_RECAPTCHA_SITE_KEY as string
						}
						onChange={setRecaptchaValue}
						theme={theme === 'light' ? 'light' : 'dark'}
					/>
				</div>
				<Button type='submit' disabled={isLoadingLogin}>
					Войти в аккаунт
				</Button>
			</form>
		</AuthWrapper>
	)
}

'use client'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'

import { Loading } from '@/features/auth/components'

import {
	Button,
	Field,
	FieldDescription,
	FieldError,
	FieldLabel,
	Input,
	Switch
} from '@/shared/components/ui'
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle
} from '@/shared/components/ui'
import { useProfile } from '@/shared/hooks'

import { useUpdateProfileMutation } from '../hooks'
import { SettingSchema, TypeSettingsSchema } from '../schemes'
import { UserButton, UserButtonLoading } from './UserButton'

export function SettingsForm() {
	const { user, isLoading } = useProfile()

	const form = useForm<TypeSettingsSchema>({
		resolver: zodResolver(SettingSchema),
		values: {
			name: user?.displayName || '',
			email: user?.email || '',
			isTwoFactorEnabled: user?.isTwoFactorEnabled || false
		}
	})

	const { update, isLoadingUpdate } = useUpdateProfileMutation()

	const onSubmit = (values: TypeSettingsSchema) => {
		update(values)
	}

	if (!user) return null

	return (
		<Card className="w=['400px']">
			<CardHeader className='flex flex-row items-center justify-between'>
				<CardTitle>Настройки профиля</CardTitle>
				{isLoading ? <UserButtonLoading /> : <UserButton user={user} />}
			</CardHeader>
			<CardContent>
				{isLoading ? (
					<Loading />
				) : (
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
										disabled={isLoadingUpdate}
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
										disabled={isLoadingUpdate}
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
							name='isTwoFactorEnabled'
							render={({ field, fieldState }) => (
								<Field
									data-invalid={fieldState.invalid}
									className='flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm'
								>
									<FieldLabel>
										Двухфакторная аутентификация
									</FieldLabel>
									<FieldDescription>
										Включите двухфакторную аутентификацию
										для вашей учетной записи
									</FieldDescription>
									<Switch
										disabled={isLoadingUpdate}
										checked={field.value}
										onCheckedChange={field.onChange}
										aria-invalid={fieldState.invalid}
									></Switch>
									{fieldState.invalid && (
										<FieldError
											errors={[fieldState.error]}
										></FieldError>
									)}
								</Field>
							)}
						></Controller>
						<Button type='submit' disabled={isLoadingUpdate}>Сохранить</Button>
					</form>
				)}
			</CardContent>
		</Card>
	)
}

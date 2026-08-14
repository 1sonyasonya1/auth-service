'use client'

import { useSearchParams } from 'next/navigation'

import { useVerificationMutation } from '../hooks'
import { AuthWrapper } from './AuthWrapper'
import { useEffect } from 'react'
import { Loading } from './Loading'



export function NewVerificationForm() {
	const searchParams = useSearchParams()
	const token = searchParams.get('token')

	const { verification } = useVerificationMutation()

	useEffect(() => {
		verification(token)
	}, [token])
	return (
		<AuthWrapper heading='Подтверждение почты'>
			<div>
				<Loading />
			</div>
		</AuthWrapper>
	)
}

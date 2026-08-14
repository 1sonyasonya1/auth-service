import { api } from "@/shared/api";

class VerificationSercive {
	public async newVerification(token: string | null) {
		const response = await api.post('auth/email-confirmation', { token })

        return response;
	}
}

export const verificationService = new VerificationSercive()

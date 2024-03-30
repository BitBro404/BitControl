import { AuthModel } from "../Domain/auth.model";
import AuthRepository from "../Domain/auth.repository";

export async function ActivateUseCase() {
    const { uid, token } = new AuthModel();
    await AuthRepository.active({ uid, token });
}
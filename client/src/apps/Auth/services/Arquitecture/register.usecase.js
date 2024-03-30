import { AuthModel } from "../Domain/auth.model";
import AuthRepository from "../Domain/auth.repository";

export async function RegisterUseCase() {
    const { username, password } = new AuthModel();
    await AuthRepository.Register({ username, password });
}
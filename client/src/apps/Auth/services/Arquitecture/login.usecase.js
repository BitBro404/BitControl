import { AuthModel } from "../Domain/auth.model";
import AuthRepository from "../Domain/auth.repository";

export async function LoginUseCase(repository=AuthRepository, { username = AuthModel.username, password = AuthModel.password }) {
    return await repository.login({ username, password })
}
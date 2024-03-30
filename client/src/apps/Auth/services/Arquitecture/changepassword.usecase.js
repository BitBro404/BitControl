import { AuthModel } from "../Domain/auth.model";
import AuthRepository from "../Domain/auth.repository";

export async function ChangePasswordUseCase() {
    const { new_password, re_new_password, uid, token } = new AuthModel();
    await AuthRepository.changePassword({ new_password, re_new_password, uid, token });
}
import { AuthModel } from "./auth.model";

const AuthRepository = {
    login: ({ username, password } = new AuthModel()) => Promise.resolve({ access: AuthModel.access, refresh: AuthModel.refresh }),
    logout: () => Promise.resolve(),
    register: ({ username, password, re_password, email } = new AuthModel()) => Promise.resolve(),
    changePassword: ({ new_password, re_new_password, uid, token } = new AuthModel()) => Promise.resolve(),
    active: ({ uid, token } = new AuthModel()) => Promise.resolve(),
}

export default AuthRepository;
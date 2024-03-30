import { LoginUseCase, authActions } from "../apps/Auth/services";
import { SesionStore } from "../store/SesionStore";

const SesionHooks = () => {
  const { setTokens, destroySesion } = SesionStore((state) => state);
  const login = (data) => {
    LoginUseCase(authActions, data).then((response) => {
      setTokens(response);
    });
  };
  const logout = () => {
    destroySesion(null);
  };
  return { login, logout };
};

export default SesionHooks;

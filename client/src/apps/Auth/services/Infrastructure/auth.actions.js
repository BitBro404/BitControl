import AuthRepository from "../Domain/auth.repository";
import { AuthModel } from "../Domain/auth.model";
import baseApi from '../../../../apis/base.api';
const authActions = Object.create(AuthRepository);

authActions.login = async function ({ username, password }) {
    const { data } = await baseApi.post('jwt/create/', { username, password });
    return data;
}


export default authActions;
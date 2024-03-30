import type {AuthInterfaces} from "./AuthInterfaces.ts";
import {User} from "../../../Profile/services/Domain/UserInterfaces.ts";
export interface UserRepository{
    login(username:User["username"],password:string):Promise<AuthInterfaces>;
    register(username:string,password:string):Promise<AuthInterfaces>;
    logout():Promise<void>;
    getUser():Promise<AuthInterfaces>;
}

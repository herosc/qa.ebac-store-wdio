import { loginData } from "../globalLogin.data";

export const ct01Data = {
    login: {
        email: loginData.ct01.email,
        password: loginData.ct01.password
    },
    expect: {
        welcomeMessage: 'Olá, CT01 (não é CT01? Sair)'
    }
}
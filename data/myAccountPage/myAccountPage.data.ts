import { loginData } from "../globalLogin.data";

/**
 * Dados específicos para o caso de teste [CT-01] - User should be able to Log in and view their Welcome message.
 */
export const ct01Data = {
    login: {
        email: loginData.ct01.email,
        password: loginData.ct01.password
    },
    expect: {
        welcomeMessage: 'Olá, CT01 (não é CT01? Sair)'
    }
}
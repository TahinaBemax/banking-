const USERNAME = ['tahina.bemax@gamil.com', 'tahina'];
const PASSWORD = 'admin';

export function authentication(username: string, password: string) {
    if(USERNAME.includes(username) && password === PASSWORD ){
        return true;
    }

    return false;
}   
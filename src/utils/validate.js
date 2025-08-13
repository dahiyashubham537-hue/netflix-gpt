export const checkValidData=(email,password)=>{
    const isEmailValid=/^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/gm.test(email)
    const isPassValid=/^((?=\S*?[A-Z])(?=\S*?[a-z])(?=\S*?[0-9]).{6,})\S$/.test(password)
    if(!isEmailValid) return 'Email is invalid'
    if(!isPassValid) return 'Password is invalid'
    return null
}
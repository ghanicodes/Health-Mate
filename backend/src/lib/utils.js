import validator from "validator";

function validateSignup(req) {
    const {
        userName,
        email,
        password,
        phone
    } = req.body;

    if (!userName){
        throw new Error("Name is required")
    }else if(!validator.isEmail(email)){
        throw new Error("Invalid Email Address!")
    }else if(!validator.isStrongPassword(password)){
        throw new Error("Password is not strong enough")
    }else if(!phone){
        throw new Error("Phone No is required")
}
}



function validateLogin(req){ 
    const {email, password} = req.body;

    if(!validator.isEmail(email)){
        throw new Error("Invalid Email Address!")
    }
    else if(!validator.isStrongPassword(password)){
        throw new Error("Password is not strong enough")
    }

}


export { validateSignup, validateLogin };
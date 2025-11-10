export const registerUser = (data) => {
    localStorage.setItem("user", JSON.stringify(data));
};

export const loginUser = (email, password) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return false;
    return user.email === email && user.password === password;
};
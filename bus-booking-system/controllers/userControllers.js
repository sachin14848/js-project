const createUser = (req, res) => {
    const { name, email, password } = req.body;
    // Here you would typically call a service to handle the user creation logic
    res.send(`User created with name ${name}, email ${email}`);
}

module.exports = {
    createUser,
};
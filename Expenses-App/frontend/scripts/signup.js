const url = "http://localhost:4000/api";

async function handleSignup(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);
  try {
    const res = await axios.post(`${url}/sign-up`, data);
    console.log(res.data);
    alert(res.data.message || "signup successfully!");
  } catch (error) {
    console.log("Error : ", error.response);
    alert(error.response.data.message || "Error");
  }
}

async function handleLogin(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);
  try {
    const res = await axios.post(`${url}/login`, data);
    alert(res.data.message || "Login Success");
  } catch (err) {
    alert(err?.response.data.message || "Error Login");
  }
}

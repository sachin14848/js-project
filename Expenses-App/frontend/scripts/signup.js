const url = "http://localhost:4000/api/sign-up";

function handleSignup(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);
  try {
    const res = axios.post(url, data);
    alert(res.data.message || "signup successfully!");
  } catch (error) {
    alert(error.message || "Error");
  }
}

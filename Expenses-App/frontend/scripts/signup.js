const url = "http://localhost:4000/api";

async function handleSignup(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);
  try {
    const res = await axios.post(`${url}/sign-up`, data);
    console.log(res.data);
    alert(res.data.message || "signup successfully!");
    event.target.reset();
    window.location.pathname = "/Expenses-App/frontend/login/index.html";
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
    event.target.reset();
    localStorage.setItem("token", res.data.data.token);
    window.location.pathname = "/Expenses-App/frontend/index.html";
  } catch (err) {
    alert(err?.response.data.message || "Error Login");
  }
}

async function handleExpenseCreation(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const payload = Object.fromEntries(formData);
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You are not loggedIn. try to login first.");
      window.location.pathname = "/Expenses-App/frontend/login/index.html";
      return;
    }
    const res = await axios.post(`${url}/expense`, payload, {
      headers: { Authorization: token },
    });
    alert(res.data.message || "Expense is create");
  } catch (error) {
    alert(error?.response?.data?.message || "Error creating expense");
  }
}

async function getAllExpense() {
  try {
    const token = localStorage.getItem("token");
    const expenses = await axios.get(`${url}/expense`, {
      headers: { Authorization: token },
    });
    return expenses;
  } catch (error) {
    alert(
      error?.response?.data?.message || "Error getting All Expense By User!",
    );
  }
}

const displayAllExpense = async () => {
  const ul = document.querySelector("ul");
  const expenses = await getAllExpense();
  console.log(expenses.data?.data);
  expenses?.data?.data?.forEach((expense) => {
    console.log(expense);
    const li = document.createElement("li");
    li.textContent = `${expense.amount} - ${expense.desc} - ${expense.category}`;
    li.className = "";

    const dbtn = document.createElement("button");
    dbtn.textContent = "Delete Expense";
    dbtn.className = "btn";
    dbtn.addEventListener("click", () => {
      deleteExpense(expense.id);
    });
    li.appendChild(dbtn);

    ul.appendChild(li);
  });
};

const deleteExpense = async (id) => {
  try {
    const token = localStorage.getItem("token");
    await axios.delete(`${url}/expense/${id}`, {
      headers: { Authorization: token },
    });
    alert(`expense id ${id} is deleted!`);
  } catch (error) {
    alert(error?.response?.data?.message || "Error deleting Expense!");
  }
};

const cashfree = Cashfree({
  mode: "sandbox",
});
document.getElementById("renderBtn").addEventListener("click", async () => {
  try {
    const response = await axios.post(`${url}/payment`);
    let checkoutOptions = {
      paymentSessionId: response?.data?.data?.paymentId,
      redirectTarget: "_self",
    };
    cashfree.checkout(checkoutOptions);
  } catch (error) {
    alert(error.response?.data?.message || "Error Creating payment");
  }
});

const showLeaderboard = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.get(`${url}/expense/leaderBoard`, {
      headers: { Authorization: token },
    });
    const leaderboard = document.getElementById("leaderboard");
    const data = response.data.data;
    data.forEach((user) => {
      const li = document.createElement("li");
      li.textContent = `${user.id} - ${user.name} - ${user.totalExpenses} `;
      leaderboard.appendChild(li);
    });
  } catch (error) {
    console.log(error);
    alert(error?.response?.data?.message || "Error deleting Expense!");
  }
};

async function askCategoryByAI() {
  try {
    const desc = document.getElementById("descInputPassword1").value.trim();

    if (!desc) return;

    const token = localStorage.getItem("token");

    const response = await axios.post(
      "http://localhost:4000/api/ask",
      {
        desc,
      },
      {
        headers: {
          Authorization: token,
        },
      },
    );

    const category = response.data.data.category;

    document.getElementById("category").value = category;

    console.log("AI Suggested Category:", category);
  } catch (error) {
    console.error(
      "AI Category Error:",
      error.response?.data?.message || error.message,
    );
  }
}

async function forgetPassword(event) {
  event.preventDefault();
  try {
    const email = event.target.email.value;
    const response = await axios.post("http://localhost:4000/api/password/forgotpassword", {
      email,
    });
    alert(response.data.message || "Email Sended!");
  } catch (error) {
    console.error(
      "AI Category Error:",
      error.response?.data?.message || error.message,
    );
    alert(error.response?.data?.message || error.message);
  }
};

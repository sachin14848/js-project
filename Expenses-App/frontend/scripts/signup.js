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

async function getAllExpense(page = 1, limit = 2) {
  try {
    const token = localStorage.getItem("token");
    const expenses = await axios.get(`${url}/expense`, {
      params: {
        page,
        limit,
      },
      headers: {
        Authorization: token,
      },
    });
    return expenses;
  } catch (error) {
    alert(
      error?.response?.data?.message || "Error getting All Expense By User!",
    );
  }
}

const displayAllExpense = async (nextPage, limit) => {
  const ul = document.querySelector("ul");
   ul.replaceChildren();
  const expenses = await getAllExpense(nextPage, limit);
  expenses?.data?.data?.data?.forEach((expense) => {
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
  const pagination = expenses?.data?.data?.pagination;
  setPagination(pagination);
};

const changeLimit = (value) => {
  const limit = Number(value);

  localStorage.setItem("limit", limit);

  displayAllExpense(1, limit);
};

const displayPaginationData = () => {
  const currentPage = Number(localStorage.getItem("currentPage")) || 1;
  const totalPages = Number(localStorage.getItem("totalExpense")) || 1;
  const hasMore = localStorage.getItem("hasMore") === "true";

  document.getElementById("paginationInfo").textContent =
    `Page ${currentPage} of ${totalPages}`;

  document.getElementById("prevBtn").disabled = currentPage <= 1;
  document.getElementById("nextBtn").disabled = !hasMore;
};

const setPagination = (pagination) => {
  localStorage.setItem("nextPage", pagination.nextPage);
  localStorage.setItem("hasMore", pagination.hasMore);
  localStorage.setItem("totalExpense", pagination.totalPages);
  localStorage.setItem("currentPage", pagination.currentPage);

  displayPaginationData();
};

const changePage = (direction) => {
  const currentPage = Number(localStorage.getItem("currentPage")) || 1;

  const nextPage = currentPage + direction;

  if (nextPage < 1) return;

  const hasMore = localStorage.getItem("hasMore") === "true";

  if (direction > 0 && !hasMore) return;

  displayAllExpense(nextPage);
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

const showLeaderboard2 = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.get(`${url}/expense/leaderBoard`, {
      headers: { Authorization: token },
    });

    const data = response.data.data;
    const leaderboard = document.getElementById("leaderboard2");

    leaderboard.innerHTML = "";

    // Calculate totals
    const totalUsers = data.length;

    const combinedExpenses = data.reduce(
      (total, user) => total + Number(user.totalExpenses || 0),
      0,
    );

    const averageExpenses = totalUsers > 0 ? combinedExpenses / totalUsers : 0;

    // Update summary cards
    document.getElementById("totalUsers").textContent = totalUsers;

    document.getElementById("combinedExpenses").textContent =
      `₹${combinedExpenses.toLocaleString("en-IN")}`;

    document.getElementById("averageExpenses").textContent =
      `₹${averageExpenses.toLocaleString("en-IN", {
        maximumFractionDigits: 2,
      })}`;

    // Render table
    data.forEach((user, index) => {
      const amount = Number(user.totalExpenses || 0);

      const percentage =
        combinedExpenses > 0
          ? ((amount / combinedExpenses) * 100).toFixed(2)
          : 0;

      const tr = document.createElement("tr");

      const rank =
        index === 0
          ? "🥇"
          : index === 1
            ? "🥈"
            : index === 2
              ? "🥉"
              : index + 1;

      tr.innerHTML = `
        <td class="fw-bold">${rank}</td>
        <td>${escapeHTML(user.name)}</td>
        <td class="fw-semibold">
          ₹${amount.toLocaleString("en-IN")}
        </td>
        <td>
          <div class="d-flex align-items-center gap-2">
            <div class="progress flex-grow-1" style="height: 7px;">
              <div
                class="progress-bar bg-success"
                style="width: ${percentage}%"
              ></div>
            </div>
            <small>${percentage}%</small>
          </div>
        </td>
      `;

      leaderboard.appendChild(tr);
    });

    if (totalUsers === 0) {
      leaderboard.innerHTML = `
        <tr>
          <td colspan="4" class="text-center text-muted">
            No leaderboard data found.
          </td>
        </tr>
      `;
    }
  } catch (error) {
    console.error("Leaderboard error:", error);

    document.getElementById("leaderboard").innerHTML = `
      <tr>
        <td colspan="4" class="text-center text-danger">
          Failed to load leaderboard.
        </td>
      </tr>
    `;
  }
};

// Prevent user names from injecting HTML
function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[char],
  );
}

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
    const response = await axios.post(
      "http://localhost:4000/api/password/forgotpassword",
      {
        email,
      },
    );
    alert(response.data.message || "Email Sended!");
  } catch (error) {
    console.error(
      "AI Category Error:",
      error.response?.data?.message || error.message,
    );
    alert(error.response?.data?.message || error.message);
  }
}

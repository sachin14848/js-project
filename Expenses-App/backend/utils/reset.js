const getHtmlTemplate = (id) => {
  return `
    <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Reset Password</title>
        <style>
          * {
            box-sizing: border-box;
          }

          body {
            font-family: Arial, sans-serif;
            background: #f4f6f9;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
          }

          .container {
            background: white;
            padding: 30px;
            width: 90%;
            max-width: 400px;
            border-radius: 12px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.08);
          }

          h2 {
            text-align: center;
            margin-bottom: 25px;
          }

          input {
            width: 100%;
            padding: 12px;
            margin: 10px 0;
            border: 1px solid #ddd;
            border-radius: 6px;
          }

          button {
            width: 100%;
            padding: 12px;
            background: #2563eb;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            margin-top: 15px;
          }

          button:hover {
            background: #1d4ed8;
          }

          #message {
            text-align: center;
            margin-top: 15px;
          }
        </style>
      </head>

      <body>
        <div class="container">
          <h2>Reset Your Password</h2>

          <form id="resetForm">
            <input
              type="password"
              id="password"
              placeholder="Enter new password"
              minlength="8"
              required
            />

            <input
              type="password"
              id="confirmPassword"
              placeholder="Confirm new password"
              minlength="8"
              required
            />

            <button type="submit">Update Password</button>
          </form>

          <p id="message"></p>
        </div>

        <script>
          const resetForm = document.getElementById("resetForm");
          const message = document.getElementById("message");

          resetForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const password = document.getElementById("password").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            if (password !== confirmPassword) {
              message.textContent = "Passwords do not match!";
              message.style.color = "red";
              return;
            }

            try {
              const response = await fetch("/api/password/reset/${encodeURIComponent(id)}", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ password }),
              });

              const result = await response.json();

              message.textContent = result.message;
              message.style.color = response.ok ? "green" : "red";

              if (response.ok) {
                resetForm.reset();
              }
            } catch (error) {
              message.textContent = "Something went wrong. Please try again.";
              message.style.color = "red";
            }
          });
        </script>
      </body>
      </html>
    `;
};

module.exports = getHtmlTemplate
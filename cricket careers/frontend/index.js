const url = "http://localhost:4000/api/players";

const handleFormSubmit = async (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  console.log("Form Data:", Object.fromEntries(formData.entries()));
  const data = Object.fromEntries(formData);

  try {
    const res = await axios.post(url, data);
    console.log(res);
    alert(res.data.message || "Player information submitted successfully!");
    event.target.reset();
  } catch (error) {
    console.error("Error submitting player information:", error);
    alert(error.message || "Failed to submit player information.");
  }
};

const searchResult = document.getElementById("searchResult");

const handleSearch = async (event) => {
  event.preventDefault();
  const searchName = event.target.searchName.value;
  try {
    const res = await axios.get(`${url}?search=${searchName}`);
    console.log(res);
    searchResult.inertHTML = `<pre>${JSON.stringify(res.data.data, null, 2)}</pre>`;
    alert(res.data.message || "Search completed successfully!");
    // You can also update the UI with the search results here
  } catch (error) {
    console.error("Error searching player information:", error);
    alert(error.message || "Failed to search player information.");
  }
};
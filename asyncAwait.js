const fetchTodo = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1"
    );
    const data = await response.json();
    console.log("data", data);
  } catch (err) {
    console.log("something went wrong");
  }
};
fetchTodo();

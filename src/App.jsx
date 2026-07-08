import useSWR from "swr";
import "./App.css";

const url = "http://localhost:3001/200?sleep=2000";
const headers = { Accept: "application/json" };

const fetcher = async (url) => {
  const response = await fetch(url, { headers });

  return response.json();
};

function App() {
  return <p>Status : ok</p>;
}

export default App;

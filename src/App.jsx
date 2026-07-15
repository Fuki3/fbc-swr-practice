import useSWR from "swr";
import "./App.css";

const url = "http://localhost:3001/200?sleep=2000";
const headers = { Accept: "application/json" };

const fetcher = async (url) => {
  const response = await fetch(url, { headers });

  return response.json();
};

function App() {
  const { data, error, isLoading } = useSWR(url, fetcher, {
    revalidateOnMount: true,
  });
  if (error) return <p>Failed to load.</p>;
  if (isLoading) return <p>Loading...</p>;
  return <p>Status : {data.description}</p>;
}

export default App;

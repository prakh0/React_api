import { useEffect, useState } from "react";
import axios from "axios";

import "./App.css";

function App() {
  const [rate, setRate] = useState<number | null>(null);

  const [loading, setLoading] = useState(true);

  const API_KEY = "62c824eeb8092145351d97df5f797a1a";

  useEffect(() => {
    axios
      .get(
        `https://api.exchangerate.host/convert?access_key=${API_KEY}&from=PKR&to=INR&amount=700`
      )
      .then((response) => {
        console.log(response.data);

        setRate(response.data.result);

        setLoading(false);
      })
      .catch((error) => {
        console.log(error);

        setLoading(false);
      });
  }, []);

  return (
    <div
      style={{
        padding: "1px",
        fontFamily: "Times New Roman",
        fontWeight: "bold",
        fontStyle: "italic",
        backgroundColor: "pink",
        color: "green",
      }}
    >
      <h1>Currency Exchange App</h1>

      {loading ? (
        <h2>Loading exchange rate...</h2>
      ) : (
        <h2>700 PKR = {rate} INR</h2>
      )}
    </div>
  );
}

export default App;
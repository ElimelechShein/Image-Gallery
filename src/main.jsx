import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import axios from "axios";
const BASE_URL = import.meta.env.VITE_SERVER_URL;

// Requesting initial data from the server before the APP component renders

async function primaryData() {
  try {
    const res = await axios.get(`${BASE_URL}/api/images`, {
      params: {
        page: 1,
        category: "",
        sortBy: "",
      },
    });
    createRootFunction(res.data.hits);
  } catch (error) {
    console.log(error);
    createRootFunction();
  }
  return null;
}

primaryData();

const createRootFunction = (data) => {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <App data={data} />
    </StrictMode>
  );
};

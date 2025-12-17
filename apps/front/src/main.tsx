import ReactDOM from "react-dom/client";

import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./utils/orpc";
import "./styles/index.scss";
import App from "./app";

const rootElement = document.getElementById("app");

if (!rootElement) {
  throw new Error("Root element not found");
}

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>,
  );
}

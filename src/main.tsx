import { createRoot } from "react-dom/client";
import TerraQuest from "./App";
import "./styles.css";

const page = window.location.pathname.replace(/\/$/, "") || "/";
createRoot(document.getElementById("root")!).render(<TerraQuest page={page} />);

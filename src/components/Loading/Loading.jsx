import "./Loading.css";
import { LoaderPinwheel } from "lucide-react";

function Loading() {
  return (
    <main className="loading_message">
      <p>Loading, please wait</p>
      <LoaderPinwheel className="spinner" />
    </main>
  );
}

export default Loading;

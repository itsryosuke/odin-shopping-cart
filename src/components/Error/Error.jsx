import "./Error.css";
import { Ghost } from "lucide-react";

function Error() {
  return (
    <main className="error_message">
      <p>Something went wrong or you found a non-existing page</p>
      <Ghost />
    </main>
  );
}

export default Error;

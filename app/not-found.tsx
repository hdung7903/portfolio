import Link from "next/link";
import Tx from "./components/Tx";

export default function NotFound() {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="not-found-code">404</div>
        <h1 className="not-found-title"><Tx s={"Page not found"} /></h1>
        <p className="not-found-desc">
          <Tx s={"The page you are looking for doesn't exist or has been moved. Let's get you back on track."} />
        </p>
        <Link href="/" className="btn-primary">
          <Tx s={"Return home →"} />
        </Link>
      </div>
    </div>
  );
}

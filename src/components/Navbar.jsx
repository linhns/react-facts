import reactLogo from "../assets/react-logo.png";
import "./Navbar.css";

export default function Navbar() {
    return (
        <header>
            <nav>
                <img src={reactLogo} alt="React logo" />
                <span>ReactFacts</span>
            </nav>
        </header>
    );
}

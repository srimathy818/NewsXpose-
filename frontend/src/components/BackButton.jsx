import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

export default function BackButton() {
    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate(-1)}
            className="fixed top-24 left-4 z-40 btn btn-secondary px-4 py-2 text-sm backdrop-blur-md bg-white/80 shadow-soft hidden md:flex"
        >
            <FaArrowLeft className="text-primary-600" />
            <span>Back</span>
        </button>
    );
}

import { Link } from "react-router-dom";
import { FaHistory } from "react-icons/fa";

export default function History() {
  return (
    <div className="container-custom spacing-section animate-fade-in">
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="card-modern max-w-2xl relative overflow-hidden group hover:border-accent-400">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100/50 rounded-bl-full -mr-16 -mt-16 transition-all group-hover:bg-accent-100/50" />

          <div className="relative z-10 p-8 sm:p-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-50 text-primary-600 mb-8 shadow-soft">
              <FaHistory className="text-3xl" />
            </div>

            <h1 className="hero-title text-3xl sm:text-4xl mb-6">
              Search <span className="text-gradient">History</span>
            </h1>

            <p className="hero-subtitle mb-10 max-w-lg mx-auto">
              We're currently refining the history vault. Detailed past predictions and timeline analysis will be accessible here very soon.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/dashboard" className="btn btn-secondary px-8">
                Back to Dashboard
              </Link>
              <Link to="/check" className="btn btn-primary px-8 shadow-soft-lg">
                Start New Check
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

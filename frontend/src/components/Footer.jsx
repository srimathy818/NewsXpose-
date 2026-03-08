import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-32 pt-20 pb-12 px-6 border-t border-neutral-200 bg-gradient-to-b from-transparent to-primary-50 animate-slide-up">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="inline-block mb-6 group">
              <div className="group-hover:animate-float-subtle transition-transform duration-500">
                <Logo size="w-10 h-10" textClass="text-2xl" />
              </div>
            </Link>
            <p className="text-[#475569] text-base max-w-md leading-relaxed font-medium">
              Empowering the world with advanced news verification and transparency. NewsXpose is your trusted tool for identifying truth in the digital age.
            </p>
          </div>


        </div>

        <div className="pt-8 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#475569] text-sm font-medium">
            © {currentYear} NewsXpose. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-[#475569] hover:text-accent-500 cursor-pointer text-sm transition-colors font-medium">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-[#475569] hover:text-accent-500 cursor-pointer text-sm transition-colors font-medium">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

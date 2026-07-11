import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 text-sm py-6 border-t border-gray-700 text-center">
      <p>© {new Date().getFullYear()} RPG Master — built by Nicolas Rosa</p>
      <nav className="mt-2 space-x-4">
        <Link to="/" className="hover:text-yellow-400">Home</Link>
        <Link to="/Info" className="hover:text-yellow-400">Info</Link>
        <Link to="/Criar" className="hover:text-yellow-400">Create</Link>
        <Link to="/Contact" className="hover:text-yellow-400">Contact</Link>
        <Link to="/privacy-policy" className="hover:text-yellow-400">Privacy Policy</Link>
      </nav>
    </footer>
  );
};

export default Footer;

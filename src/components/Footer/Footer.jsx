import './Footer.css';

export const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container center">
        <p>© {new Date().getFullYear()} Amit Tiwari — Built with React + Vite</p>
        <p className="footer-links">
          <a href="https://www.linkedin.com/in/your-linkedin" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          {" | "}
          <a href="https://github.com/your-github" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          {" | "}
          <a href="mailto:your-email@gmail.com">
            Gmail
          </a>
        </p>
      </div>
    </footer>
  );
};

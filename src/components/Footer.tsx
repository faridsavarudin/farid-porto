export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="foot">
      <div className="wrap foot__row">
        <p>© {currentYear} Farid Savarudin</p>
        <ul className="foot__links">
          <li><a href="https://github.com/faridsavarudin" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href="https://linkedin.com/in/farid-savarudin" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href="mailto:faridsavarudin@gmail.com">faridsavarudin@gmail.com</a></li>
        </ul>
      </div>
    </footer>
  );
}

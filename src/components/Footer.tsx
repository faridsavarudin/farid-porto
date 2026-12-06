export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="foot">
      <div className="wrap">
        <p className="foot__line">Open to hybrid and remote work from Bandung.</p>
        <ul className="foot__links">
          <li><a href="https://github.com/faridsavarudin" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href="https://linkedin.com/in/farid-savarudin" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href="mailto:faridsavarudin@gmail.com">faridsavarudin@gmail.com</a></li>
        </ul>
        <p className="foot__fine">
          {currentYear} Farid Savarudin. Built with Next.js and TypeScript.
        </p>
      </div>
    </footer>
  );
}



const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; {new Date().getFullYear()} Task-Management-App. All rights reserved.</p>
        <p className="footer-subtext">
          Manage your tasks efficiently
        </p>
      </div>
    </footer>
  );
};

export default Footer;
const Footer = () => {
  return (
    <footer className="border-t-4 border-brand bg-primary">
      <div className="mx-auto max-w-6xl px-4 py-4">
        <div className="text-center">
          <p className="text-sm text-white/70">
            © {new Date().getFullYear()} Palas Kumar Farsoiya. Fluid Intelligence Lab, IIT Roorkee.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

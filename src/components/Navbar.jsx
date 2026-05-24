const Navbar = () => {
  const total = 25000;
  const token = false;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <div className="container-fluid">
        <a className="navbar-brand text-white" href="#">Pizzería Mamma Mia!</a>
        <div className="d-flex me-auto gap-2">
          <button className="btn btn-sm btn-outline-light text-white border-light">🍕 Home</button>
          {token ? (
            <>
              <button className="btn btn-sm btn-outline-light text-white border-light">🔓 Profile</button>
              <button className="btn btn-sm btn-outline-light text-white border-light">🔒 Logout</button>
            </>
          ) : (
            <>
              <button className="btn btn-sm btn-outline-light text-white border-light">🔐 Login</button>
              <button className="btn btn-sm btn-outline-light text-white border-light">🔐 Register</button>
            </>
          )}
        </div>
        <div className="d-flex">
          <button className="btn btn-sm btn-outline-info text-info border-info fw-bold">
            🛒 Total: ${total.toLocaleString('es-CL')}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

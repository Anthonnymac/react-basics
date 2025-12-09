import Pic from "../assets/react.svg";

export function Navbar() {
  return (
    <>
      <div className="navbar">
        <div className="logo">
          <img src={Pic} alt="Logo" />
          <h2>MyBrand</h2>
        </div>

        <ul className="nav-links">
          <li><a href="">Home</a></li>
          <li><a href="">About</a></li>
          <li><a href="">Blog</a></li>
          <li><a href="">Contact</a></li>
        </ul>
      </div>
    </>
  );
}

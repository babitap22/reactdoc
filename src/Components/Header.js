import  {LOGO_URL}  from "../Utils/constants"

const Header = () => {
  return (
    <div className="navbar">
      <div className="Logo-Container">
        <img src={LOGO_URL}/>
      </div>

      <div className="nav-item">
        <li>Home</li>
        <li>Contact</li>
        <li>About Us</li>
        <li>Cart</li>
      </div>
    </div>
  );
};

export default Header;
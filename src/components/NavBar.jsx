// src/components/NavBar.jsx
import { NavLink } from 'react-router-dom';

const activeStyle = ({ isActive }) => ({
  marginRight: '1rem',
  textDecoration: 'none',
  fontWeight: isActive ? '700' : '400',
});

export default function NavBar() {
  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>
      <NavLink to="/" style={activeStyle} end>Inicio</NavLink>
      <NavLink to="/acerca" style={activeStyle}>Acerca</NavLink>
      <NavLink to="/contacto" style={activeStyle}>Contacto</NavLink>
    </nav>
  );
}

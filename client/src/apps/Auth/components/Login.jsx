import ParentCardLayout from "../../../../layouts/ParentCardLayout";
import Icon from "../../../assets/lordicon/Icon.json";
import { useState } from "react";
import SesionHooks from "../../../hooks/SesionHooks";
const LoginForm = () => {
  const { login } = SesionHooks();
  const [data, setData] = useState({
    username: "",
    password: "",
  });

  const handleInput = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    login(data);
  };
  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="username">
          Usuario <i className="bi bi-person-badge"></i>
        </label>
        <input
          type="text"
          className="form-control form-control-border"
          id="username"
          placeholder="Ej. john.doe"
          name="username"
          onInput={handleInput}
        />
      </div>
      <div className="form-group">
        <label htmlFor="password">
          Contraseña <i className="bi bi-key-fill"></i>
        </label>
        <input
          type="password"
          className="form-control form-control-border"
          id="password"
          name="password"
          onInput={handleInput}
        />
      </div>
      <button type="submit" className="btn btn-success">
        Entrar <i className="bi bi-door-open"></i>
      </button>
    </form>
  );
};
const Login = () => {
  return (
    <div className="col col-lg-6">
      <ParentCardLayout
        icon={Icon}
        title="Login"
        header="Login"
        component={<LoginForm />}
      />
    </div>
  );
};

export default Login;

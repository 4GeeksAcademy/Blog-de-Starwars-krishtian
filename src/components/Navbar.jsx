import { useNavigate } from "react-router-dom";
import logoStarWars from "/workspaces/Blog-de-Starwars-krishtian/src/assets/img/vecteezy_star-wars-logo-png-star-wars-icon-transparent-png_27127494.png";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Navbar = () => {

  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">

        <a className="navbar-brand" style={{ marginLeft: "35px" }} href="#">
          <img src={logoStarWars} alt="Star Wars" width="80" height="70" />
        </a>

        <li className="nav-item dropdown me-5 btn btn-primary">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
            Favoritos
          </a>

          <ul className="dropdown-menu dropdown-menu-end">

            {store.list_fav.length === 0 && (
              <li className="dropdown-item text-muted">No favorites</li>
            )}

            {store.list_fav.map((ele) => (
              <li
                key={`${ele.uid}-${ele.type}`}
                className="dropdown-item d-flex justify-content-between align-items-center"
              >

                
                <span
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    dispatch({ type: "set_detail_url", payload: ele.url });

                    if (ele.type === "people") navigate("/people-detail");
                    if (ele.type === "planet") navigate("/planets-detail");
                    if (ele.type === "vehicle") navigate("/vehicles-detail");
                  }}
                >
                  {ele.name}
                </span>

                
                <span
                  style={{ cursor: "pointer", color: "red", fontSize: "18px" }}
                  onClick={() =>
                    dispatch({
                      type: "del_fav",
                      payload: { uid: ele.uid, type: ele.type }
                    })
                  }
                >
                  🗑️
                </span>

              </li>
            ))}

          </ul>
        </li>
      </div>
    </nav>
  );
};

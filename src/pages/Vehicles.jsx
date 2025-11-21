import React, { useEffect } from 'react'
import { Navbar } from '../components/Navbar.jsx'
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useNavigate } from "react-router-dom";

const Vehicles = () => {

  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();

  
  const handleGoToDetails = async (url) => {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();

      dispatch({
        type: "Save_vehicles_detail",
        payload: data.result.properties
      });

      navigate("/vehicles-detail");

    } catch (error) {
      console.error("Error fetching vehicles data", error)
    }
  };

  
  const handleMove = async (que) => {
    try {
      let url = "";

      if (que === "next") {
        if (!store.data_vehicles.next) {
          alert("No more vehicles to show");
          return;
        }
        url = store.data_vehicles.next;

      } else if (que === "previus") {
        if (!store.data_vehicles.previous) {
          alert("No more vehicles to show");
          return;
        }
        url = store.data_vehicles.previous;
      }

      const response = await fetch(url);
      const data = await response.json();

      dispatch({ type: "data_vehicles", payload: data });

    } catch (error) {
      console.error("Error fetching vehicles data", error);
    }
  };

  
  useEffect(() => {
    const getVehicles = async () => {
      try {
        const response = await fetch("https://www.swapi.tech/api/vehicles");

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();

        dispatch({ type: "data_vehicles", payload: data });

      } catch (error) {
        console.error("Error fetching vehicles data", error);
      }
    };

    getVehicles();
  }, []);

  
  const handlefav = (elemento) => {

    const encontrado = store.list_fav.find(
      (ele) => ele.uid === elemento.uid && ele.type === "vehicle"
    );

    if (encontrado) {
      alert("This vehicle is already in your favorites");
      return;
    }

    dispatch({
      type: "set_fav",
      payload: { ...elemento, type: "vehicle" }
    });
  };

  
  const renderVehicles = store.data_vehicles.results &&
    store.data_vehicles.results.map((ele) => {
      return (
        <div key={ele.uid}>
          <div className="card" style={{ width: "16rem" }}>
            <img
              src="https://placehold.co/286x180?text=Star+Wars+Vehicle"
              className="card-img-top"
              alt="Star Wars Vehicle"
            />
            <div className="card-body">
              <h5 className="card-title">{ele.name}</h5>
              <br />
              <a
                href="#"
                className="btn btn-outline-primary me-2"
                onClick={() => handleGoToDetails(ele.url)}
              >
                Learn more
              </a>
              <a
                href="#"
                className="btn btn-outline-warning"
                style={{ marginLeft: "70px" }}
                onClick={() => handlefav(ele)}
              >
                ♡
              </a>
            </div>
          </div>
        </div>
      )
    });

  return (
    <div>
      {/* <Navbar /> */}
      <br />
      <h1 style={{ color: "red", marginLeft: "50px" }}>Vehicles</h1>
      <br />

      <div
        className="d-flex align-items-center justify-content-between"
        style={{ marginLeft: "30px", marginRight: "30px" }}
      >

        <button
          onClick={() => handleMove("previus")}
          className="btn btn-outline-danger"
        >
          ⟨
        </button>

        <div className="d-flex flex-row gap-3 overflow-auto" style={{ width: "100%" }}>
          {renderVehicles}
        </div>

        <button
          onClick={() => handleMove("next")}
          className="btn btn-outline-danger"
        >
          ⟩
        </button>

      </div>
    </div>
  );
};

export default Vehicles;

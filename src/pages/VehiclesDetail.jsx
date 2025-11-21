import React, { useEffect } from 'react'
import useGlobalReducer from '../hooks/useGlobalReducer';
import { Navbar } from '../components/Navbar';

const VehiclesDetail = () => {

  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    const getDetails = async () => {

      if (!store.detail_url) return;

      try {
        const response = await fetch(store.detail_url);
        const data = await response.json();

        dispatch({
          type: "Save_vehicles_detail",
          payload: data.result.properties
        });

      } catch (error) {
        console.error("Error loading vehicle details", error);
      }
    };

    getDetails();
  }, [store.detail_url, dispatch]);

  if (!store.vehicles_details || !store.vehicles_details.name) {
    return (
      <div className="text-center mt-5">
        <h2>Loading vehicle details...</h2>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <br /><br />

      <div className="row" style={{ marginLeft: "50px" }}>
        <div className="col">
          <img
            src="https://placehold.co/286x180?text=Star+Wars+Vehicle"
            className="card-img-top"
            alt="Star Wars Vehicle"
          />
        </div>

        <div className="col text-center">
          <h1>{store.vehicles_details.name}</h1>
          <br />
          <p>
            Vehicles are essential parts of the Star Wars universe, ranging from speeders
            used on distant planets to massive ground transporters used in galactic battles.
          </p>
        </div>
      </div>

      <hr style={{ border: "1px solid red", width: "80%", margin: "20px auto" }} />

      <div
        className="row text-danger text-center"
        style={{ marginLeft: "50px", marginTop: "35px" }}
      >
        <div className="col">
          <p><strong>Model:</strong></p>
          <p>{store.vehicles_details.model || "Unknown"}</p>
        </div>

        <div className="col">
          <p><strong>Manufacturer:</strong></p>
          <p>{store.vehicles_details.manufacturer || "Unknown"}</p>
        </div>

        <div className="col">
          <p><strong>Length:</strong></p>
          <p>{store.vehicles_details.length || "Unknown"}</p>
        </div>

        <div className="col">
          <p><strong>Crew:</strong></p>
          <p>{store.vehicles_details.crew || "Unknown"}</p>
        </div>

        <div className="col">
          <p><strong>Vehicle Class:</strong></p>
          <p>{store.vehicles_details.vehicle_class || "Unknown"}</p>
        </div>
      </div>
    </div>
  );
};

export default VehiclesDetail;

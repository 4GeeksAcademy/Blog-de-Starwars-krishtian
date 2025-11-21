import React, { useEffect } from 'react'
import useGlobalReducer from '../hooks/useGlobalReducer';
import { Navbar } from '../components/Navbar';

const PlanetsDetail = () => {

  const { store, dispatch } = useGlobalReducer();

  

  
  useEffect(() => {
    const getDetails = async () => {

      if (!store.detail_url) return; 

      try {
        const response = await fetch(store.detail_url);
        const data = await response.json();

        dispatch({type: "Save_planets_detail",payload: data.result.properties});

      } catch (error) {
        console.error("Error obteniendo detalles desde dropdown", error);
      }
    };

    getDetails();
  }, [store.detail_url, dispatch]);


  
  if (!store.planets_details || !store.planets_details.name) {
    return (
      <div className="text-center mt-5">
        <h2>Loading details...</h2>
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
            src="https://placehold.co/286x180?text=Star+Wars"
            className="card-img-top"
            alt="Star Wars"
          />
        </div>

        <div className="col text-center">
          <h1>{store.planets_details.name}</h1>
          <br />

          <p>
            The characters of Star Wars form a vast universe where each one contributes a key
            piece to the story. From heroes like Luke Skywalker, who goes from being a farm boy
            to becoming a legendary Jedi, to iconic villains like Darth Vader, whose presence
            commands respect in every scene. Leia Organa stands out for her bravery and
            leadership, demonstrating that the Force doesn't belong only to the Jedi. Han Solo
            adds a rebellious and cunning touch, always accompanied by Chewbacca, his loyal
            co-pilot. Yoda, small but wise, teaches the true meaning of the Force, while characters
            like Obi-Wan Kenobi represent honor and sacrifice. Together, they create a saga where
            destiny, family, and the struggle between good and evil intertwine in a story that has
            marked generations.
          </p>
        </div>
      </div>

      <hr style={{ border: "1px solid red", width: "80%", margin: "20px auto" }} />

      
      <div
        className="row text-danger text-center"
        style={{ marginLeft: "50px", marginTop: "35px" }}
      >
        <div className="col">
          <p><strong>Climate:</strong></p>
          <p>{store.planets_details.climate || "Unknown"}</p>
        </div>

        <div className="col">
          <p><strong>Diameter:</strong></p>
          <p>{store.planets_details.diameter || "Unknown"}</p>
        </div>

        <div className="col">
          <p><strong>Rotation Period:</strong></p>
          <p>{store.planets_details.rotation_period || "Unknown"}</p>
        </div>

        <div className="col">
          <p><strong>Terrain:</strong></p>
          <p>{store.planets_details.terrain || "Unknown"}</p>
        </div>

        <div className="col">
          <p><strong>Population:</strong></p>
          <p>{store.planets_details.population || "Unknown"}</p>
        </div>
      </div>
    </div>
  );
};

export default PlanetsDetail;

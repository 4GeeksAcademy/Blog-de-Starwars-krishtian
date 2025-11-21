import React, { useEffect } from 'react'
import { Navbar } from '../components/Navbar.jsx'
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useNavigate } from "react-router-dom";



const Planets = () => {

  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();

  const handleGoToDetails = async (url) => {

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();


      dispatch({ type: "Save_planets_detail", payload: data.result.properties });

      navigate("/planets-detail");


    } catch (error) {
      console.error("Error fetching people data", error)
    }
  }

  const handleMove = async (que) => {

    try {

      let url = "";

      if (que === "next") {

        if (store.data_planets.next === null) {
          alert("No more characters to show");
          return;
        }
        url = store.data_planets.next;

      } else if (que === "previus") {

        if (store.data_planets.previous === null) {
          alert("No more characters to show");
          return;
        }
        url = store.data_planets.previous;

      }

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();

      dispatch({ type: "data_planets", payload: data })


    } catch (error) {
      console.error("Error fetching people data", error)
    }
  };

  useEffect(() => {
    const getPeople = async () => {
      try {
        const response = await fetch("https://www.swapi.tech/api/planets");

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();

        // dispatch({type: "Save_people_list" , payload: data.results });
        dispatch({ type: "data_planets", payload: data });


      } catch (error) {
        console.error("Error fetching people data", error)
      }
    };

    getPeople();
  }, []);

  const handlefav = (elemento) => {

    const encontrado = store.list_fav.find((ele) => ele.name === elemento.name);

    if (encontrado) {
      //   dispatch({type:"del_fav", payload: elemento.name})

      alert("This character is already in your favorites");
      return;
    }

    dispatch({
      type: "set_fav",
      payload: { ...elemento, type: "planet" }
    });


  }




  const renderPeople = store.data_planets.results &&
    store.data_planets.results.map((ele) => {
      return (
        <div key={ele.uid}>



          <div>
            <div className="card" style={{ width: "16rem" }}>
              <img src="https://placehold.co/286x180?text=Star+Wars" className="card-img-top" alt="Star Wars" />
              <div className="card-body flex-column">
                <h5 className="card-title">{ele.name}</h5>
                <p className="card-text"><br /><br /></p>
                <a href="#" className="btn btn-outline-primary"
                  style={{ marginRight: "70px" }}
                  onClick={() => handleGoToDetails(ele.url)}>Learn more</a>
                <a href="#" className="btn btn-outline-warning" onClick={() => handlefav(ele)} >♡</a>
              </div>
            </div>
          </div>



        </div>
      )
    })


  return (

    <div>

      <br />
      <h1 className='text-init' style={{ color: "red", marginLeft: "50px" }}>Planets</h1>
      <br />

      <div
        className="d-flex align-items-center justify-content-between"
        style={{ marginLeft: "30px", marginRight: "30px" }}
      >

        <button
          onClick={() => handleMove("previus")}
          className="btn btn-outline-danger"
          style={{ fontSize: "24px", padding: "10px 8px", marginRight: "10px" }}
        >
          ⟨
        </button>


        <div className="d-flex flex-row gap-3 overflow-auto" style={{ width: "100%" }}>
          {renderPeople}
        </div>


        <button
          onClick={() => handleMove("next")}
          className="btn btn-outline-danger"
          style={{ fontSize: "24px", padding: "10px 8px", marginLeft: "10px" }}
        >
          ⟩
        </button>
      </div>




    </div>
  )
}

export default Planets;

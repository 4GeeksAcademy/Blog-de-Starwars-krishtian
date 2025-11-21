export const initialStore = () => {
  return {
    people: [],
    people_details: {},
    data_people: {},
    message: null,

    data_planets: {},
    planets_details: {},

    data_vehicles: {},
    vehicles_details: {},

    list_fav: [],

    detail_url: "",
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      }
    ]
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'add_task':

      const { id, color } = action.payload

      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };




    case 'Save_people_list':
      const lista = action.payload;
      return {
        ...store, people: lista
      }

    case 'Save_people_detail':
      const details = action.payload;
      return {
        ...store, people_details: details
      }



    case 'data_people':
      const data = action.payload;
      return {
        ...store, data_people: data
      }

    case 'data_planets':
      const dataPlanets = action.payload;
      return {
        ...store, data_planets: dataPlanets
      }

    case 'Save_planets_detail':
      const detailsPlanets = action.payload;
      return {
        ...store, planets_details: detailsPlanets
      }

    case 'data_vehicles':
      const dataVehicles = action.payload;
      return {
        ...store,
        data_vehicles: dataVehicles
      }

    case 'Save_vehicles_detail':
      const detailsVehicles = action.payload;
      return {
        ...store,
        vehicles_details: detailsVehicles
      }




    case 'set_fav':
      const newFav = action.payload;
      return {
        ...store, list_fav: [...store.list_fav, newFav]
      }

    case 'del_fav':
      const { uid, type } = action.payload;
      return {
        ...store,
        list_fav: store.list_fav.filter(
          (ele) => !(ele.uid === uid && ele.type === type)
        )
      }


    case "set_detail_url":
      return {
        ...store,
        detail_url: action.payload
      }


    default:
      throw Error('Unknown action.');


  }
}

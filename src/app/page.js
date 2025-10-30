"use client";
import Header from "../../components/Header";
import Main from "../../components/Main";
import Results from "../../components/Results";
import Footer from "../../components/Footer";
import { useReducer } from "react";
import InputContext from "../../components/Context";
import { useEffect } from "react";

const initialState = {
  vin: "",
  year: "",
  make: "",
  model: "",
  trim: "",
  odometer: "",
  zip: "",
  radius: 150,
  maxDom: 120,
  maxMiles: 200000,
  targetMargin: 10,
  useDummyData: false,
};

const dummyData = {
  vin: "1HGCM82633A123456",
  year: "2022",
  make: "Toyota",
  model: "Corolla",
  trim: "LE",
  odometer: "18000",
  zip: "10001",
  radius: 200,
  maxDom: 90,
  maxMiles: 150000,
  targetMargin: 12,
  useDummyData: true,
  getRetailData: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_VIN":
      return { ...state, vin: action.payload };
    case "SET_YEAR":
      return { ...state, year: action.payload };
    case "SET_MAKE":
      return { ...state, make: action.payload };
    case "SET_MODEL":
      return { ...state, model: action.payload };
    case "SET_TRIM":
      return { ...state, trim: action.payload };
    case "SET_ODOMETER":
      return { ...state, odometer: action.payload };
    case "SET_ZIP":
      return { ...state, zip: action.payload };
    case "SET_RADIUS":
      return { ...state, radius: action.payload };
    case "SET_MAX_DOM":
      return { ...state, maxDom: action.payload };
    case "SET_MAX_MILES":
      return { ...state, maxMiles: action.payload };
    case "SET_TARGET_MARGIN":
      return { ...state, targetMargin: action.payload };
    case "SET_DUMMYDATA":
      return { ...state, useDummyData: action.payload };
    case "LOAD_DUMMYDATA":
      return { ...state, ...dummyData };
    case "getRetailData":
      return { ...state, getRetailData: action.payload };
    default:
      return state;
  }
}

export default function Home() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    if (state.useDummyData) {
      dispatch({ type: "LOAD_DUMMYDATA" });
    }
  }, [state.useDummyData]);

  return (
    <InputContext.Provider value={{ state, dispatch }}>
      <div id="app-container" className="mx-6 p-8 sm:mx-44">
        <Header />
        <Main />
        <Results />
        <Footer />
      </div>
    </InputContext.Provider>
  );
}

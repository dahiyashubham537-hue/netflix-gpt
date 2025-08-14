import { useEffect } from "react";
import { API_Options } from "../utils/constant";
import Header from "./Header";
import { useDispatch } from "react-redux";
import { addNowPlayingMovies } from "../utils/movieSlice";
import MainContent from "./MainContent";
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";

const Browse = () => {
  useNowPlayingMovies();
  return (
    <div>
      <Header />
      <MainContent />
    </div>
  );
};
export default Browse;

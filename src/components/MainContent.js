import { useSelector } from "react-redux";

const MainContent = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);
  return <div>{movies}HI</div>;
};
export default MainContent;

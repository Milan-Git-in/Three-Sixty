import Header from "@/Components/Header";
import Carousel from "@/Components/Carousel";
import Events from "@/Components/Events";
import Popular from "@/Components/Popular";
import Grids from "@/Components/Grids";
import Footer from "@/Components/Footer";

const Homepage = () => {
  return (
    <>
      <Header />
      <Carousel />
      <Popular />
      <Events />
      <Grids />
      <Footer />
    </>
  );
};

export default Homepage;

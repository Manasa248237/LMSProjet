import Cards from "../components/Cards";
import { Carousel } from "../components/Carousel";
import Courses1 from "../components/Courses1";

export default function Home() {
  return (
    <div>
      <section className="py-16 text-center"></section>
      <Carousel />
      <Cards />
      <Courses1 />
    </div>
  );
}

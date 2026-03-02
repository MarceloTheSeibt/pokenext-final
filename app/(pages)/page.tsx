import Container from '../components/Container';
import PokemonGrid from "../components/pokemon/PokemonGrid";

export const metadata = {
  title: "Home"
}

export default function Home() {
  return (
    <Container className="hm">
      <PokemonGrid />
    </Container>
  );
}

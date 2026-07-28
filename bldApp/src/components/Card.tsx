import "./Card.css";

interface CardProps {
  sigla: string;
  titulo: string;
  imagem: string;
}

const Card: React.FC<CardProps> = ({ sigla, titulo, imagem }) => {
  return (
    <div className="card">

      <span className="card-sigla">
        {sigla}
      </span>

      <img
        className="card-imagem"
        src={imagem}
        alt={titulo}
      />

      <p className="card-titulo">
        {titulo}
      </p>

    </div>
  );
};

export default Card;
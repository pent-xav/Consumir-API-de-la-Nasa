import axios from "axios";
import { useEffect, useState } from "react";

export default function APOD() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:4000/api/nasa/apod")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  if (!data) return <p>Cargando...</p>;

  return (
    <div className="container mt-4">
      <h2>{data.title}</h2>
      <p>{data.date}</p>
      {data.media_type === "image" ? (
        <img src={data.url} className="img-fluid" alt={data.title} />
      ) : (
        <iframe src={data.url} width="100%" height="400"></iframe>
      )}
      <p className="mt-3">{data.explanation}</p>
    </div>
  );
}

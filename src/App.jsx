import { useState } from "react";
import LivroForm from "./components/LivroForm";
import LivroList from "./components/LivroList";

export default function App() {
  const [livroEdit, setLivroEdit] = useState(null);

  const handleSave = () => {
    setLivroEdit(null);
    window.location.reload();
  };

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <LivroForm livroEdit={livroEdit} onSave={handleSave} />
      <LivroList onEdit={setLivroEdit} />
    </div>
  );
}

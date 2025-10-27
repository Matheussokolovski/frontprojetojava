import { useState, useEffect } from "react";
import api from "../services/api";

export default function LivroForm({ livroEdit, onSave }) {
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");

  useEffect(() => {
    if (livroEdit) {
      setTitulo(livroEdit.titulo);
      setAutor(livroEdit.autor);
    } else {
      setTitulo("");
      setAutor("");
    }
  }, [livroEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const livro = { titulo, autor };

    if (livroEdit) {
      await api.put(`/livros/${livroEdit.id}`, livro);
    } else {
      await api.post("/livros", livro);
    }

    onSave();
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-3">
      <h2 className="text-xl font-bold">
        {livroEdit ? "Editar Livro" : "Cadastrar Livro"}
      </h2>
      <input
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        className="border p-2 w-full"
        required
      />
      <input
        type="text"
        placeholder="Autor"
        value={autor}
        onChange={(e) => setAutor(e.target.value)}
        className="border p-2 w-full"
        required
      />
      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Salvar
      </button>
    </form>
  );
}

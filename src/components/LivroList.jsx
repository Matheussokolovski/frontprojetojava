import { useEffect, useState } from "react";
import api from "../services/api";

export default function LivroList({ onEdit }) {
  const [livros, setLivros] = useState([]);

  const carregarLivros = async () => {
    const response = await api.get("/livros");
    setLivros(response.data);
  };

  const excluirLivro = async (id) => {
    await api.delete(`/livros/${id}`);
    carregarLivros();
  };

  useEffect(() => {
    carregarLivros();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Lista de Livros</h2>
      <table className="min-w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Título</th>
            <th className="p-2 border">Autor</th>
            <th className="p-2 border">Ações</th>
          </tr>
        </thead>
        <tbody>
          {livros.map((livro) => (
            <tr key={livro.id}>
              <td className="p-2 border">{livro.id}</td>
              <td className="p-2 border">{livro.titulo}</td>
              <td className="p-2 border">{livro.autor}</td>
              <td className="p-2 border space-x-2">
                <button
                  className="bg-blue-500 text-white px-2 py-1 rounded"
                  onClick={() => onEdit(livro)}
                >
                  Editar
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded"
                  onClick={() => excluirLivro(livro.id)}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

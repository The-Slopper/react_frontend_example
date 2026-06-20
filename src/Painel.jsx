export default function Painel({ itens }) {
  return (
    <div className="flex bg-erro text-ok p-[5px]">
      <h1 className="text-sm">Usuários</h1>
      <ul className="grid grid-cols-5 gap-[2px] float-right">
        {itens.map((it, i) => (
          <li
            key={i}
            className="mt-[17px] ml-[3px] bg-purple-700 text-purple-800 text-4xl"
          >
            {it.nome}
          </li>
        ))}
      </ul>
      <button className="absolute bottom-[-20px] left-2 bg-acento text-fundo px-[11px]">
        Adicionar
      </button>
    </div>
  );
}

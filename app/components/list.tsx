interface ListProps {
  id: number;
  text: string;
}

export default function List({id, text} : ListProps) {
  return (
    <li className="flex px-3" key={text}>
      <input type="checkbox" className="scale-150" id={id.toString()} />
      <label htmlFor={id.toString()} className="group flex items-center gap-3 self-stretch p-3 leading-normal" rel="noreferrer">
        {text}
      </label>
    </li>
  )
}
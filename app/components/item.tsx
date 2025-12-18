interface ItemProps {
  id: number;
  text: string;
  done: boolean;
  onToggle: () => void;
}

export default function Item({ id, text, done, onToggle }: ItemProps) {
  return (
    <li className="flex px-3">
      <input
        id={id.toString()}
        type="checkbox"
        className="scale-150"
        checked={done}
        onChange={onToggle}
      />
      <label htmlFor={id.toString()} className="group flex items-center gap-3 self-stretch p-3 leading-normal" rel="noreferrer">
        {text}
      </label>
    </li>
  )
}
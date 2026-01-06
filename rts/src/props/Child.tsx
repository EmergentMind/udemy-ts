interface ChildProps {
  color: string;
  onClick: () => void;
  children?: React.ReactNode;
}

// typescript doesn't know this is a react component
export const Child = ({ color, onClick }: ChildProps) => {
  return (
    <div>
      {color}
      <button onClick={onClick}>Click me</button>
    </div>
  );
};

// typescript knows that this will be a react component
export const ChildAsFunctionComponent: React.FC<ChildProps> = ({
  color,
  onClick,
}) => {
  return (
    <div>
      {color}
      <button onClick={onClick}>Click me</button>
    </div>
  );
};

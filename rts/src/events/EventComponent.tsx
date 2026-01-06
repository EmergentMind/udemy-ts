const EventComponent: React.FC = () => {
  // `e` was changed to `event` to be more clear and the React event is annotated as the type
  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event);
  };

  return (
    <div>
      <input onChange={onChange} />
    </div>
  );
};

export default EventComponent;

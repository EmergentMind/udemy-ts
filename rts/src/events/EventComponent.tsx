const EventComponent: React.FC = () => {
  // if onchange is defined here, typescript shows an error on the `e` event element argument
  const onChange = (e) => {
    console.log(e);
  };
  // in contrast, in the second input, the same functionality is written in line but
  // doesn't show an error on `e`
  // this is an example of how type inference system works
  return (
    <div>
      <input onChange={onChange} />
      <input onChange={(e) => console.log(e)} />
    </div>
  );
};

export default EventComponent;

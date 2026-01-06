const EventComponent: React.FC = () => {
  // `e` was changed to `event` to be more clear and the React event is annotated as the type
  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event);
  };

  // There are other types of events that you may want to use, other than just "ChangeEvent"
  // The event type can be found by hovering the attribute information (<Shift+K> on my nvim) of the
  // proper in the html element and the LSP will display it.
  // For example, hovering over `onDragStart=` in the div below, will display:
  // ```
  // (property) React.DOMAttributes<HTMLDivElement>.onDragStart?: React.DragEventHandler<HTMLDivElement> | undefined
  // ```
  // and we can see that we are looking for `React.DragEventHandler<HTMLDivElement>` and then add that as the
  // type annotation to our onDragStart function
  // In this example there is an error on onDragStart in the div because React spec has changed but you get the idea
  const onDragStart = (event: React.DragEventHandler<HTMLDivElement>) => {
    console.log(event);
  };
  return (
    <div>
      <input onChange={onChange} />
      <div draggable onDragStart={onDragStart}>
        Drag Me!
      </div>
    </div>
  );
};

export default EventComponent;

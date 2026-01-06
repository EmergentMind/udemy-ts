import { ChildAsFunctionComponent } from "./Child";

const Parent = () => {
  return (
    <ChildAsFunctionComponent
      color="red"
      onClick={() => console.log("Clicked")}
    >
      asdf
    </ChildAsFunctionComponent>
  );
};

export default Parent;

import { AxiosResponse, AxiosPromise } from "axios";

interface ModelAttributes<T> {
  set(update: T): void;
  getAll(): T;
  get<K extends keyof T>(key: K): T[K];
}
interface Sync<T> {
  fetch(id: number): AxiosPromise;
  save(data: T): AxiosPromise;
}
interface Events {
  on(eventName: string, callback: () => void): void;
  trigger(eventName: string): void;
}
export interface HasId {
  id?: number;
}

export class Model<T extends HasId> {
  constructor(
    private attributes: ModelAttributes<T>,
    private events: Events,
    private sync: Sync<T>,
  ) {}

  //Passthrough delegations: allows delegating Model methods to the "actual" methods
  //defined in the associated submodules/classes. e.g. Model.on() passes requests/delegates
  //to Events.on()

  // NOTE: the following three commented lines are effectively the same as the
  // uncommented line that follows them. the uncommented line is a 'shortcut'
  // for writing the commented lines. The short hand can _only_ be done when the constructor
  // initializes the underlying class properties inside its constructor as above.
  // if the the properties inialzied outside of the constructor and then defined in the constructor
  // the shorthand below will fail because TS won't know the order of operations. See TS course video:
  // https://www.udemy.com/course/typescript-the-complete-developers-guide/learn/lecture/15067024#content
  // // get on() {
  //     return this.events.on; // notice we are not calling on(), we are returning a _reference_ to on
  // }
  on = this.events.on;
  trigger = this.events.trigger;
  get = this.attributes.get;

  // coordinated delegations: involve coordination of several "sub" methods to
  // produce the intended outcome
  set(update: T): void {
    this.attributes.set(update);
    this.events.trigger("change");
  }
  fetch(): void {
    const id = this.get("id");
    if (typeof id !== "number") {
      throw new Error("Cannot fetch without an id");
    }
    this.sync.fetch(id).then((response: AxiosResponse): void => {
      this.set(response.data);
    });
  }
  save(): void {
    this.sync
      .save(this.attributes.getAll())
      .then((response: AxiosResponse): void => {
        this.trigger("save");
      })
      .catch(() => {
        this.trigger("error");
      });
  }
}

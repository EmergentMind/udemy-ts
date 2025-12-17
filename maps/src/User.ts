import { faker } from "@faker-js/faker";
import { Mappable } from "./CustomMap";

// `implements Mappable` is optional but helps TS point us in the right direction
// if User doesn't satisfy Mappable
export class User implements Mappable {
  name: string;
  location: {
    lat: number;
    lng: number;
  };

  constructor() {
    this.name = faker.name.firstName();
    this.location = {
      lat: parseFloat(faker.address.latitude()),
      lng: parseFloat(faker.address.longitude()),
    };
  }

  markerContent(): string {
    return `User Name: ${this.name}`;
  }
}

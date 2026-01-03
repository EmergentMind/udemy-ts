import { Collection } from "../models/Collection";

export abstract class CollectionView<T, P> {
  constructor(
    public parent: Element | null,
    public collection: Collection<T, P>,
  ) {}

  abstract renderItem(model: T, itemParent: Element): void;

  render(): void {
    if (this.parent) {
      this.parent.innerHTML = "";

      const templateElement = document.createElement("template");

      // `of` is important here to ensure that the type from collection.models is past to model
      for (let model of this.collection.models) {
        const itemParent = document.createElement("div");
        this.renderItem(model, itemParent);
        templateElement.content.append(itemParent);
      }
      this.parent.append(templateElement.content);
    }
  }
}

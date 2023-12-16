export abstract class ObjectBase {
  object() {
    return Object.assign({}, this);
  }

  toFirestoreObject(): any {
    return this;
  }
}

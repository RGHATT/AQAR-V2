export type MarkerData = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
  type: PropertyType;
  price: number;
};

export enum PropertyType {
  Apartment = "APARTMENT",
  Building = "BUILDING",
  Villa = "VILLA",
  Workspace = "WORKSPACE",
  Store = "STORE",
  Chalet = "CHALET",
}

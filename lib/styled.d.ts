// Nikhil: Adds the CampusCart theme shape to styled-components types.
import "styled-components";
import type { CampusCartTheme } from "./theme";

declare module "styled-components" {
  export interface DefaultTheme extends CampusCartTheme {}
}
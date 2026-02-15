import { ComponentDto } from "./components";

export interface HomePageDto {
  data: {
    id: number;
    documentId: string;
    components: Array<ComponentDto>;
  };
}

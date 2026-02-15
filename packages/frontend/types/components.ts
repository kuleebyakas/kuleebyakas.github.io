import type { BlocksContent } from "@strapi/blocks-react-renderer";
import type { ImageDto } from "./media";

export interface BaseComponent {
  id: number;
  __component: string;
}

export interface TextComponent extends BaseComponent {
  __component: "components.text";
  text: BlocksContent;
}

export interface ImageComponent extends BaseComponent {
  __component: "components.image";
  image: ImageDto;
  description?: BlocksContent;
}

export interface WideImageComponent extends BaseComponent {
  __component: "components.wide-image";
  image: ImageDto;
  description?: BlocksContent;
}

export type ComponentDto = TextComponent | ImageComponent | WideImageComponent;

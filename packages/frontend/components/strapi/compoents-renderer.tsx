import { ComponentDto } from "@/types/components";
import { FC } from "react";
import { TextComponent } from "./text";
import { ImageComponent } from "./image";
import { WideImageComponent } from "./wide-image";

export const ComponentsRenderer: FC<{ components: Array<ComponentDto> }> = ({
  components,
}) => {
  console.log({ components });

  return components.map((component, index) => {
    if (component.__component === "components.text") {
      return (
        <TextComponent
          key={`${component.__component}_${index}`}
          content={component.text}
        />
      );
    }

    if (component.__component === "components.image") {
      return (
        <ImageComponent
          key={`${component.__component}_${index}`}
          image={component.image}
        />
      );
    }

    if (component.__component === "components.wide-image") {
      return (
        <WideImageComponent
          key={`${component.__component}_${index}`}
          image={component.image}
        />
      );
    }
  });
};

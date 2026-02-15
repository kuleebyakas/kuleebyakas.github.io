import { ImageDto } from "@/types/media";
import { getMediaUrl } from "@/utils/get-media-url";
import {
  BlocksRenderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";
import Image from "next/image";
import { FC } from "react";

export const WideImageComponent: FC<{
  image: ImageDto;
  description?: BlocksContent;
}> = ({ image, description }) => {
  console.log({ image });

  return (
    <div className="mx-auto my-4">
      <Image
        src={getMediaUrl(image)}
        width={image.width}
        height={image.height}
        alt={image.alternativeText || ""}
      />
      {description && (
        <div>
          <BlocksRenderer content={description} />
        </div>
      )}
    </div>
  );
};

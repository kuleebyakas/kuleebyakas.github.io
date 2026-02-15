import { type FC } from "react";
import {
  BlocksRenderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";

export const TextComponent: FC<{ content: BlocksContent }> = ({ content }) => {
  return (
    <div className="max-w-200 mx-auto my-1">
      <BlocksRenderer content={content} />
    </div>
  );
};

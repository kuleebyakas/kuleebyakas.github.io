import { join, parse } from "path";
import pLimit from "p-limit";
import { Downloader } from "nodejs-file-downloader";
import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd(), false);

const outputFolder = join(process.cwd(), "./public");

download();

async function download() {
  const { api } = await import("@/utils/api");
  const data = await api
    .get<Array<{ url: string }>>("/upload/files")
    .then((res) => res.data);

  const limit = pLimit(4);

  const downloaders = data.map(({ url }) => {
    return new Downloader({
      url: process.env.BACKEND_URL + url,
      directory: join(outputFolder, "." + parse(url).dir),
      cloneFiles: false,
    });
  });

  await Promise.all(
    downloaders.map((downloader) => limit(() => downloader.download())),
  );
}

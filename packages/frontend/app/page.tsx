import qs from "qs";
import { api } from "@/utils/api";
import { ComponentsRenderer } from "@/components/strapi/compoents-renderer";
import { HomePageDto } from "@/types/home-page";

export default async function Home() {
  const data = await api
    .get<HomePageDto>(
      `/home-page?${qs.stringify({ populate: ["components", "components.image"] })}`,
    )
    .then(({ data }) => data);

  return (
    <div>
      <ComponentsRenderer components={data.data.components} />
    </div>
  );
}

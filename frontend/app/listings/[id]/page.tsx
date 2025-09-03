import { getListingById } from "./action";
import View from "./view";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const { data } = await getListingById(id);

  return <View data={data} />;
};

export default Page;

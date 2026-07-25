import { groq } from "next-sanity";
import { sanityClient } from "../sanity";
import { PageInfo } from "../typings";

const query = groq`
*[_type == "pageInfo"][0]
`;

export const fetchPageInfo = async (): Promise<PageInfo> => {
  const pageInfo = await sanityClient.fetch(query);
  return pageInfo;
};
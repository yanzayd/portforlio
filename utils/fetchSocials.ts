import { groq } from "next-sanity";
import { sanityClient } from "../sanity";
import { Social } from "../typings";

const query = groq`
*[_type == "social"]
`;

export const fetchSocial = async (): Promise<Social[]> => {
  const socials = await sanityClient.fetch(query);
  return socials;
};
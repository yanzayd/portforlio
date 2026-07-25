import { groq } from "next-sanity";
import { sanityClient } from "../sanity";
import { Experience } from "../typings";

const query = groq`
*[_type == "experience"]{
  ...,
  technologies[]->
} | order(dateStarted desc)
`;

export const fetchExperience = async (): Promise<Experience[]> => {
  const experiences = await sanityClient.fetch(query);
  return experiences;
};
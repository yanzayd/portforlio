import { groq } from "next-sanity";
import { sanityClient } from "../sanity";
import { Project } from "../typings";

const query = groq`
*[_type == "projects"]{
  ...,
  technologies[]->
}
`;

export const fetchProject = async (): Promise<Project[]> => {
  const projects = await sanityClient.fetch(query);
  return projects;
};
import { groq } from "next-sanity";
import { sanityClient } from "../sanity";
import { SkillType } from "../typings";

const query = groq`
*[_type == "skill"]
`;

export const fetchSkills = async (): Promise<SkillType[]> => {
  const skills = await sanityClient.fetch(query);
  return skills;
};
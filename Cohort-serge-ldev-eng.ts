export const student = {
  name: "Mambo Djuma Serge",
  location: "Kakuma, Kenya",
  goals: [
    "Become a Full-Stack Developer",
    "Learn TypeScript, React and Node.js",
    "Build real projects and get a tech job"
  ],
  githubUrl: "https://github.com/serge-ldev-eng",
};

export function introduce(): string {
  return `Hi, I'm ${student.name} from ${student.location}. I want to become a Full-Stack Developer.`;
}

console.log(introduce());

import hero from "../assets/couples2do.png";

const repository = "https://github.com/JelanieStarks/Couples-To-do-list-SPA";
const projects = [
  ["Virtual X", "https://github.com/JelanieStarks/final-project-virtual-x"],
  ["Donut Maker", "https://github.com/JelanieStarks/DonutMakerSimple"],
  ["React Portfolio", "https://github.com/JelanieStarks/reactportfolio"],
];

export default function Couples2Do() {
  return (
    <section id="couples2do" className="scroll-mt-[75px] bg-[#2a2d36] text-[#d5d2c9]">
      <div className="mx-auto max-w-[1000px] px-4 py-20">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="inline border-b-4 border-pink-600 text-5xl font-bold">Couples2Do</h2>
            <p className="py-6 text-lg">
              A shared planner for couples to manage household tasks, routines, and Life Meetings.
            </p>
            <div className="flex flex-wrap gap-4 text-[#efd950]">
              <a className="underline" href={process.env.PUBLIC_URL + "/couples2do/"}>Open the web app</a>
              <a className="underline" href={repository + "/releases/tag/v1.0.20-beta.1"}>Beta downloads</a>
              <a className="underline" href={repository + "/blob/release/1.0.20-beta.1/docs/COMPANION-BETA-GUIDE.md"}>Chrome and ChatGPT guide</a>
            </div>
          </div>
          <img className="w-full rounded-xl" src={hero} alt="Two overlapping planner boards joined by a heart" loading="lazy" />
        </div>
        <div className="mt-12 border-t border-gray-500 pt-7">
          <h3 className="mb-4 text-2xl font-bold">More projects</h3>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {projects.map(([name, url]) => (
              <li key={name}><a className="text-[#efd950] underline" href={url}>{name}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

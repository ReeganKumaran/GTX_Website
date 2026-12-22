import { Trophy } from "lucide-react";
import Header from "../../Components/Header.js";
import TimeLineUI from "./TimeLineUI.js";

const steps = [
  {
    id: 1,
    title: "Assemble the right team",
    description:
      "We handle all aspects of vetting and choosing the right team that you don't have the time, expertise, or desire to do.",
  },
  {
    id: 2,
    title: "Sprint planning",
    description:
      "Sprint roadmap is a collective planning effort. Team members collaborate to clarify items and ensure shared understanding.",
  },
  {
    id: 3,
    title: "Tech architecture",
    description:
      "We break monolithic apps into microservices. Decoupling the code allows teams to move faster and more independently.",
  },
  {
    id: 4,
    title: "Standups & weekly demos",
    description:
      "Standups, weekly demos, and weekly reviews make sure everyone is on the same page and can raise their concerns.",
  },
  {
    id: 5,
    title: "Code reviews",
    description:
      "Code reviews before release help detect issues like memory leaks, file leaks, performance signs, and general bad smells.",
  },
  {
    id: 6,
    title: "Iterative delivery",
    description:
      "We divide the implementation process into several checkpoints rather than a single deadline.",
  },
];

// Each card spans two of these columns and starts one column after the previous
// card, so odd steps sit above the line and even steps fill the gaps below it.
const columns = steps.length + 1;

export default function TimeLine() {
  return (
    <div className="pt-16">
      <div className="text-center mb-10 px-4 flex flex-col items-center justify-center">
        <div className="w-20 h-1 bg-blue-600 mb-2 rounded-full"></div>
        <Header text1="How development" text2="through Gravitorix works" />
      </div>

      <div className="block lg:hidden relative w-full overflow-clip">
        <TimeLineUI steps={steps} />
      </div>

      <div className="hidden lg:block max-w-7xl mx-auto px-8 pb-28">
        <ol
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            gridTemplateRows: "auto auto auto",
          }}
        >
          {steps.map((step) => {
            const above = step.id % 2 !== 0;
            return (
              <li
                key={step.id}
                className={`flex items-center px-3 ${
                  above ? "flex-col justify-end" : "flex-col-reverse justify-end"
                }`}
                style={{ gridColumn: `${step.id} / span 2`, gridRow: above ? 1 : 3 }}
              >
                <div className="bg-white shadow-md hover:shadow-lg transition-shadow rounded-lg p-5 text-center w-full">
                  <h3 className="text-base font-bold text-gray-900">
                    <span className="text-blue-600">#{step.id}</span> {step.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-2">{step.description}</p>
                </div>
                <div className="h-10 w-0.5 bg-blue-500 flex-shrink-0" aria-hidden="true"></div>
              </li>
            );
          })}

          <li
            aria-hidden="true"
            className="relative h-0.5 bg-blue-500"
            style={{ gridColumn: "1 / -1", gridRow: 2 }}
          >
            {steps.map((step) => (
              <span
                key={step.id}
                className="absolute top-1/2 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-blue-100 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${(step.id / columns) * 100}%` }}
              ></span>
            ))}
            <span className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 bg-gray-50 p-1.5 text-amber-500">
              <Trophy size={24} />
            </span>
          </li>
        </ol>
      </div>
    </div>
  );
}

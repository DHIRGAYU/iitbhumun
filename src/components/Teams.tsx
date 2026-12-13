import React from "react";
import { Reveal, SectionHeader } from "./ui";

const teams = [
  {
    name: "Committee Affairs Team",
    members: [
      "Sanatan Gupta",
      "Dhruv Goyal",
      "Tanisha Mathur",
      "Naina Thomas",
      "Vaibhav Bansal",
      "Mohit Burdak",
      "Ranjith Kumar",
    ],
  },
    {
    name: "Public Relations Team",
    members: ["Pikashi Jaiswal", "Bhavya Gogia", "Karan", "Md Ayaan", "Arnav"],
  },
  {
    name: "Publicity Team",
    members: [
      "Anant Singhal",
      "Viresh Gabhane",
      "Ramkrishna Jakhar",
      "Moh. Mubaris",
      "Sri Sairam",
      "Rishit Kulkarni",
      "Pranav Pai",
      "Sushant Kumar",
      "Sarthak Singh",
      "Idhika",
    ],
  },
  {
    name: "Marketing Team",
    members: [
      "Atharv Raj Singh",
      "Manjeet Singh",
      "Ranjeet Dhagar",
      "Aditya Sahu",
      "Saksham Vijay",
      "Aditya Vishnoi",
      "Angel Bansal",
      "Atharva Kadawkar",
      "Pintu Sharma",
      "Avinash",
      "Nimit",
    ],
  },
   {
    name: "Creative Affairs Team",
    members: ["Atharv More", "Vaibhav Raj", "Vaibhav Narayanan"],
  },
];

// Stretch the last card across any empty cells so the grid has no gaps.
const lastSpan = (count: number) =>
  `${count % 2 === 1 ? "sm:col-span-2" : ""} ${
    count % 3 === 1 ? "lg:col-span-3" : count % 3 === 2 ? "lg:col-span-2" : "lg:col-span-1"
  }`;

const Teams: React.FC = () => (
  <section className="section border-t border-paper-100/10 bg-forest-900">
    <div className="page">
      <SectionHeader
        eyebrow="Organising teams"
        title={
          <>
            Our <span className="text-paper-300">teams</span>
          </>
        }
      />

      <div className="grid gap-px border border-paper-100/15 bg-paper-100/15 sm:grid-cols-2 lg:grid-cols-3">
        {teams.map((team, index) => (
          <Reveal
            key={team.name}
            delay={(index % 3) * 0.05}
            className={`bg-forest-900 ${index === teams.length - 1 ? lastSpan(teams.length) : ""}`}
          >
            <div className="h-full p-6 md:p-8">
              <div className="mb-5 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl uppercase text-paper-50">
                  {team.name.replace(/ Team$/, "")}
                </h3>
                <span className="text-xs text-paper-300 tabular">
                  {String(team.members.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="space-y-2 text-sm text-paper-100/70">
                {team.members.map((member) => (
                  <li key={member}>{member.trim()}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Teams;

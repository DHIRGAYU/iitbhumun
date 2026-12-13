import type { LucideIcon } from "lucide-react";
import {
  Shield,
  Globe,
  Gavel,
  Users,
  Building,
  Heart,
  Newspaper,
  Landmark,
} from "lucide-react";

export interface Committee {
  icon: LucideIcon;
  name: string;
  acronym: string;
  agenda: string | string[];
  description: string;
  level?: "Beginner" | "Intermediate" | "Advanced";
}

// Shared by the Committees page and the home page committee index.
export const committees: Committee[] = [
  {
    icon: Shield,
    name: "Disarmament and International Security Committee",
    acronym: "DISEC",
    agenda:
      "Promotion of multilateralism in the area of disarmament and non-proliferation",
    description:
      "The Disarmament and International Security Committee (DISEC) works on disarmament, arms control, and maintaining international peace and security.",
    level: "Advanced",
  },
  {
    icon: Globe,
    name: "United Nations Human Rights Council",
    acronym: "UNHRC",
    agenda: [
      "The humanitarian cost of Anti-Immigrant hate crime with special emphasis on Gun Violence.",
      "Addressing the Global Mental Health Crisis as a humanitarian emergency with special emphasis on student suicides."
    ],
    description:
      "The Human Rights Council addresses pressing humanitarian issues, ensuring the protection of rights and freedoms globally.",
    level: "Beginner",
  },
  {
    icon: Gavel,
    name: "Joint Parliamentary Committee",
    acronym: "JPC",
    agenda:
      "Deliberation over the grant of statehood to the UT of Ladakh",
    description:
      "The Joint Parliamentary Committee is a special committee formed by both houses of Parliament to examine specific issues, bills, or policies in detail and ensure effective oversight.",
    level: "Advanced",
  },
  {
    icon: Users,
    name: "United Nations Commission on the Status of Women",
    acronym: "UNCSW",
    agenda: [
      "Strengthening Women's Participation in Post-Conflict Reconstruction and Peacebuilding with a Gender-Responsive Approach",
      "Protecting Women and Girls from Sexual Violence in Armed Conflicts across the MENA Region"
    ],
    description:
      "The Commission on the Status of Women works to promote gender equality, protect women’s rights, and empower women worldwide.",
    level: "Intermediate",
  },
  {
    icon: Building,
    name: "All India Political Party Meet",
    acronym: "AIPPM",
    agenda:
      "Deliberation on Inter-State River Water Conflicts with emphasis on resolutions",
    description:
      "The All India Political Party Meet is a gathering of political parties to discuss national policies, coordinate strategies, and address key issues affecting the country.",
    level: "Advanced",
  },
  {
    icon: Heart,
    name: "United Nations Environment Programme",
    acronym: "UNEP",
    agenda:
      "Deliberation upon Climate-Induced Displacement and Migration.",
    description:
      "The United Nations Environment Programme works to protect the environment, promote sustainability, and address global ecological challenges.",
    level: "Beginner",
  },
  {
    icon: Newspaper,
    name: "International Press",
    acronym: "IP",
    agenda: "To be announced",
    description:
      "The International Press reports on proceedings across every committee as journalists and photographers, covering debates, interviews and press conferences.",
  },
  {
    icon: Landmark,
    name: "Uttar Pradesh Legislative Assembly",
    acronym: "UPLA",
    agenda: "To be announced",
    description:
      "The Uttar Pradesh Legislative Assembly simulates the lower house of India's most populous state, where members debate and legislate on issues that shape governance in the state.",
  },
];

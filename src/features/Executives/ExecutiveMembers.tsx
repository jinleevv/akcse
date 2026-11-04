import { type Executive } from "./members";
import { MemberCard } from "./MemberCard";

type ExecutiveMembersProps = { executives: Executive[] };

export default function ExecutiveMembers({ executives }: ExecutiveMembersProps) {
  const members = executives.flatMap((role) =>
    role.names.flatMap((name) => {
      const info = role.info[name.split(" ")[0].toLowerCase()];
      return info ? [{ name, roleLabel: role.label, info, images: role.images[name] || [] }] : [];
    })
  );

  return (
    <section className="executive-team" aria-label="Executive team">
      <div className="executive-team-heading">
        <h2>Meet the team</h2>
        <p>{members.length} members</p>
      </div>
      <div className="executive-grid">
        {members.map((member) => <MemberCard key={member.name} {...member} />)}
      </div>
    </section>
  );
}

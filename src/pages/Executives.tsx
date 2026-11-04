import ComingSoon from "@/components/ComingSoon";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import ExecutiveMembers from "@/features/Executives/ExecutiveMembers";
import { executiveMembersByYear } from "@/features/Executives/members";
import "./Collections.css";
import "./Executives.css";

const years = (Object.keys(executiveMembersByYear) as (keyof typeof executiveMembersByYear)[]).sort().reverse();

export default function Executives() {
  return (
    <div className="collection-page executives-page">
      <header className="collection-heading">
        <p className="collection-kicker">AKCSE McGill</p>
        <h1>Executives</h1>
        <p>The students organizing our events, supporting our members, and running the chapter.</p>
      </header>
      <Tabs defaultValue={years[0]}>
        <div className="collection-year-heading">
          <p>Academic year</p>
          <TabsList aria-label="Executive academic year" className="collection-year-tabs">
            {years.map((year) => (
              <TabsTrigger key={year} value={year}>{year.replace("-", "–")}</TabsTrigger>
            ))}
          </TabsList>
        </div>
        {years.map((year) => (
          <TabsContent key={year} value={year}>
            {executiveMembersByYear[year].length > 0 ? (
              <ExecutiveMembers executives={executiveMembersByYear[year]} />
            ) : (
              <ComingSoon title={`${year.replace("-", "–")} executive team`} description="Our executive team will be announced here. Check back for updates." />
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

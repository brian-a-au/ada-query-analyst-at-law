/**
 * The Org Chart on the title screen: everyone in the game, by team. A person shows once you have
 * met them in a closed case; until then they are a silhouette. `looks` lists every sprite id they
 * appear as (outfits, past selves, disguises), first the one they are best known by, each with a
 * short label. Every character id in `cast.ts` belongs to exactly one person here.
 */
export interface OrgPerson {
  looks: [id: string, label: string][];
  /** One line. Light, never mean. */
  reports: string;
  /** What the line says instead once a case is closed (its id). */
  later?: { after: string; reports: string };
}

export interface OrgTeam {
  team: string;
  note: string;
  people: OrgPerson[];
}

export const ORG: OrgTeam[] = [
  {
    team: 'Synergyly',
    note: 'The company. The QBR Tribunal meets at noon. Reorgs survived: three.',
    people: [
      { looks: [['ada', 'Data Analyst'], ['ada_c', 'Fleece vest, 2028'], ['ada_holiday', 'Holiday party 2028']], reports: 'Reports to: the evidence.', later: { after: 'analyst-after', reports: 'Data Analyst (still). Reports to: the evidence.' } },
      { looks: [['skyler', 'CEO'], ['skyler14', 'Junior PM, 2014'], ['skyler_mm', 'Week one, 2013'], ['skyler13', 'Halloween 2013'], ['skyler_lodge', 'Offsite, 2014'], ['skyler_c', 'Reading glasses, 2028'], ['skyler28', 'Halloween 2028'], ['skyler_holiday', 'Holiday party 2028']], reports: 'Reports to: the board. Has not read their pre-read either.' },
      { looks: [['brad', 'VP of Growth'], ['brad_navy', 'Sample coat'], ['brad_coat', 'Chore coat'], ['brad_c', 'Board meeting sweater'], ['brad_pod', 'Podcasting'], ['brad28', 'Halloween 2028'], ['brad_holiday', 'Holiday party 2028']], reports: 'Reports to: Skyler. Dotted line to his own LinkedIn.' },
      { looks: [['hunch', 'AI Analyst'], ['hunch_slack', 'In Slack'], ['hunch_app', 'In the app'], ['hunch_email', 'By email'], ['hunch_dash', 'In the dashboard'], ['hunch_attr', 'Attribution model, 2028']], reports: 'Reports to: executives, directly. Source: itself.' },
      { looks: [['elliot', 'Analytics Engineer'], ['elliot_c', 'Elbow patches, 2028'], ['elliot_night', 'After hours'], ['elliot28', 'Halloween 2028'], ['elliot_holiday', 'Holiday party 2028']], reports: 'Reports to: the data team. Has already graded this chart. In red.' },
      { looks: [['priya', 'Product Manager'], ['priya_pod', 'With a microphone']], reports: 'Reports to: Skyler. Will answer in S.T.A.R. format.' },
      { looks: [['sam', 'Senior Engineer']], reports: 'Reports to: the standup. Is not on mute. Probably.' },
      { looks: [['evie', 'Evals Lead']], reports: 'Reports to: the answer key. She wrote it.' },
      { looks: [['wren', 'Data Engineer'], ['wren_night', 'On call'], ['wren_holiday', 'Holiday party 2028']], reports: 'Reports to: the 3 a.m. pager.' },
      { looks: [['astrid', 'Data Architect']], reports: 'Reports to: the diagram. Dotted line to the other diagram.' },
      { looks: [['chip', 'Sales Lead']], reports: 'Reports to: a customer who said so.' },
      { looks: [['dana', 'Product Designer']], reports: 'Reports to: design review. Has left comments on this chart.' },
      { looks: [['sade', 'Head of Customer Success']], reports: 'Reports to: every customer, personally. Knows their dogs by name.' },
      { looks: [['mateo', 'UX Researcher'], ['mateo28', 'Halloween 2028']], reports: 'Reports to: how might we find out?' },
      { looks: [['mei', 'Quant UX Researcher'], ['mei_holiday', 'Holiday party 2028']], reports: 'Reports to: Mateo, somewhat agree.' },
      { looks: [['ingrid', 'Head of Marketing'], ['ingrid_c', 'Lapel pin, 2028'], ['ingrid28', 'Halloween 2028']], reports: 'Reports to: Skyler. Her billboards answer to nobody.' },
      { looks: [['odalys', 'Controller']], reports: 'Reports to: the ledger. Reconciled this chart by hand. Twice.' },
      { looks: [['tavi', 'Intern, then stenographer']], reports: 'Reports to: the transcript. Types faster than anyone talks.' },
      { looks: [['mika', 'Product Marketing Manager'], ['mika_cake', 'Cake day']], reports: 'Reports to: the launch calendar. Is turning this chart into a case study.' },
      { looks: [['remi', 'Data Scientist'], ['remi28', 'Halloween 2028']], reports: 'Reports to: p < 0.05.' },
      { looks: [['theo', 'Machine Learning Engineer'], ['theo_holiday', 'Holiday party 2028']], reports: 'Reports to: whatever lowers the loss.' },
      { looks: [['val', 'Enterprise Account Executive']], reports: 'Reports to: the gong. Rings it for emoji.' },
      { looks: [['lena', 'Chief Financial Officer']], reports: 'Reports to: the board. Carries the term sheet like a baby.' },
      { looks: [['omar', 'RevOps Lead']], reports: 'Reports to: fourteen tabs of the same report. Wears nine badges.' },
      { looks: [['yuki', 'Finance Analyst']], reports: 'Reports to: Lena. Eight months in. Having a feeling about it.' },
      { looks: [['kofi', 'BizOps Analyst']], reports: 'Reports to: a model in which this chart goes well.' },
    ],
  },
  {
    team: 'Agents',
    note: 'They do the work now. Nobody told them what the words mean.',
    people: [
      { looks: [['hunch_2', 'AI Platform, 2029']], reports: 'Reports to: the future. Source: itself.' },
      { looks: [['dispo', 'Disposable reports']], reports: 'Reports to: nobody twice.' },
      { looks: [['aplus', 'Checks the agents']], reports: 'Reports to: itself. Excellent manager.' },
      { looks: [['hunchlet', '600 of them']], reports: 'Reports to: the other 599.' },
      { looks: [['sudo', 'Acts on your behalf']], reports: 'Reports to: whoever is asking.' },
      { looks: [['max', 'Growth agent']], reports: 'Reports to: whoever prompted last.' },
      { looks: [['echo', 'Writing agent']], reports: "Reports to: you, and you're right." },
      { looks: [['dewey', 'Files what the team knows']], reports: 'Reports to: the card catalog. Quietly.' },
      { looks: [['wobble', 'Shakes every finding']], reports: 'Reports to: whatever is still standing.' },
      { looks: [['rewind', 'Showed tables as they were']], reports: 'Reported to: Wren.' },
      { looks: [['tracey', "Reads everybody's logs"]], reports: 'Reports to: everyone, by lunch.' },
      { looks: [['clarity', 'Asks what you mean']], reports: 'Reports to: could you say more about "reports"?' },
      { looks: [['penny', 'Finance agent']], reports: 'Reports to: Lena.\u00b9' },
      { looks: [['novak7', 'Diligence agent']], reports: 'Reports to: Bea. See Request 412c.' },
    ],
  },
  {
    team: 'Alumni',
    note: 'Left in 2024. Reachable on bad wifi.',
    people: [
      { looks: [['hunter', 'Alpaca farmer'], ['hunter14', 'Potluckr, 2014'], ['hunter_mm', 'Team night, 2013'], ['hunter13', 'Halloween 2013'], ['hunter_lodge', 'Offsite, 2014'], ['hunter_consult', 'Consultant, 2028'], ['hunter28', 'Halloween 2028'], ['hunter_holiday', 'Holiday party 2028']], reports: 'Reported to: Topher, then Synergyly. Now reports to the alpacas.' },
    ],
  },
  {
    team: 'Vance Capital, and the auditor',
    note: 'They check every number the company has ever shown anyone.',
    people: [
      { looks: [['observer', 'Board Observer'], ['investor', 'Angel investor, 2014']], reports: 'Reports to: his partners. Has one question. It is about AI.' },
      { looks: [['bea', 'Diligence Associate']], reports: 'Reports to: Sterling. The binder reports to Bea.' },
      { looks: [['desmond', 'External Auditor']], reports: 'Reports to: the audit committee. Signs nothing he has not traced.' },
    ],
  },
  {
    team: 'Halo Effect Media',
    note: 'The ad agency. Arrives with a deck and four boxes of pastries.',
    people: [
      { looks: [['rhoda', 'Account Director']], reports: 'Reports to: the client, quarterly, in a deck.' },
    ],
  },
  {
    team: 'Customers',
    note: 'One of them. Several times.',
    people: [
      { looks: [['pat', 'In person'], ['pat_web', 'Web visitor'], ['pat_app', 'App user'], ['pat_crm', 'CRM contact'], ['caller', 'On the phone']], reports: 'Reports to: nobody. Is four people. Is one person.' },
    ],
  },
  {
    team: 'Potluckr, 2011 to 2014',
    note: 'Potlucks, a gong, and one office manager who balanced everything.',
    people: [
      { looks: [['topher', 'Founder'], ['topher_mm', 'Team night, 2013'], ['topher13', 'Halloween 2013'], ['topher_lodge', 'Offsite, 2014']], reports: 'Reported to: the wall counter. Only looked at things that go up.' },
      { looks: [['marge', 'Office Manager'], ['marge_mm', 'Team night, 2013'], ['marge13', 'Halloween 2013'], ['marge_lodge', 'Offsite, 2014']], reports: 'Reports to: nobody, dear. Everyone reports to Marguerite.' },
      { looks: [['imogen', 'Engineer (as the Heiress)']], reports: 'Reported to: Topher. Answered to: the potato salad count.' },
      { looks: [['duck', 'Rubber duck'], ['duck_mm', 'Team night, 2013'], ['duck13', 'Halloween 2013']], reports: 'Reports to: Hunter’s desk. Has never once interrupted.' },
      { looks: [['percival', 'Host, Murder & Mingle Co.']], reports: 'Reports to: whoever booked the house. Dies at 8:15 sharp.' },
    ],
  },
];

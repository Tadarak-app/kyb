export type OpportunityStatus = "details-pending" | "upcoming";
export type Opportunity = { slug:string; title:string; category:string; summary:string; leader:string; credentials:string[]; cost:"Free"|"Not specified"; status:OpportunityStatus; format?:string; language?:string; audience?:string; kind:"program"|"initiative"; };
export type Person = { name:string; role:string; bio:string; credentials?:string[]; };
export type Story = { slug:string; title:string; category:string; date:string; summary:string; };

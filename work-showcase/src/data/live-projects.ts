// Replace these five demo slots with the user-supplied live project code/assets.
export type DemoProject = {number:string;title:string;category:string};
export const DEMO_PROJECTS:DemoProject[]=Array.from({length:5},(_,index)=>({number:String(index+1).padStart(2,'0'),title:`Demo project ${index+1}`,category:'Website / Android app · Demo slot'}));

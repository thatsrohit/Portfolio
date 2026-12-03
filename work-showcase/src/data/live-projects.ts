export type LiveProject = {number:string;title:string;category:string;projectId?:string;url?:string;images?:[string,string,string];alts?:[string,string,string]};
export const LIVE_PROJECTS:LiveProject[]=[
{number:'01',title:'Premium Hotel',category:'Website / Hotel discovery',projectId:'premium-hotel',url:'https://premium-hotel.vercel.app/',images:['/showcase/premium-hotel-live.webp','/showcase/hotel-mockup.webp','/showcase/premium-hotel-rooms.webp'],alts:['Actual Premium Hotel homepage','AI-generated Premium Hotel presentation mockup','Actual room catalogue']},
{number:'02',title:'ThatsEGO',category:'Website / Fashion storefront',projectId:'thatsego',url:'https://thatsego.com/',images:['/projects/thatsego-hero.webp','/showcase/thatsego-mockup.webp','/projects/thatsego-products.webp'],alts:['Actual ThatsEGO homepage','AI-generated ThatsEGO presentation mockup','Actual ThatsEGO product catalogue']},
{number:'03',title:'Fitbin',category:'Android / Fitness companion',projectId:'fitbin',images:['/projects/fitbin-workout.webp','/showcase/fitbin-mockup.webp','/projects/fitbin-progress.webp'],alts:['Actual Fitbin workout planner','AI-generated Fitbin presentation mockup','Actual Fitbin training progress']},
{number:'04',title:'Demo project 4',category:'Website / Android app · Demo slot'},
{number:'05',title:'Demo project 5',category:'Website / Android app · Demo slot'}
];

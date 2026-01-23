export interface Project {
  tag: string;
  title: string;
  desc: string;
  images: string[];
  url: string;
}

export const projectData: Project[] = [
	{
		tag: 'Web App',
		title: 'Skylight Safety Net',
		desc: 'A clean, reliable web app for field workflows and tracking.',
		images: ['/projects/dgs1-full.png', '/projects/dgs2-full.png'],
		url: 'https://skylightv2.vercel.app/',
	},
	{
		tag: 'Brand + Site',
		title: 'MR FACE Artist Gallery',
		desc: 'Simple funnel, strong copy, and a crisp identity system.',
		images: [
			'/projects/dgs1-full.png',
			'/projects/dgs2-full.png',
			'/projects/dgs3-full.png',
		],
		url: 'https://www.mrface.art/',
	},
	{
		tag: 'Landing Page',
		title: 'Duku Solutions Tech Consultants',
		desc: 'Fast build, clear messaging, and conversion-focused layout.',
		images: ['/projects/dgs3-full.png', '/projects/dgs4-full.png'],
		url: 'https://www.dukusolutions.com/',
	},
	{
		tag: 'Brand + Site',
		title: 'DGS Benefits',
		desc: 'Simple funnel, strong copy, and a crisp identity system.',
		images: [
			'/projects/dgs1-full.png',
			'/projects/dgs2-full.png',
			'/projects/dgs3-full.png',
		],
		url: 'https://www.dgsbenefits.com/',
	},
	{
		tag: 'Brand + Site',
		title: 'Central Island Construction',
		desc: 'Branding, logo design, website design and development.',
		images: [
			'/projects/cic1-full.png',
			'/projects/cic2-full.png',
			'/projects/cic3-full.png',
		],
		url: 'https://centralislandconstruction.com/',
	},
];

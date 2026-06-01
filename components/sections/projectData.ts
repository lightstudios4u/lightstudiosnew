export interface Project {
  tag: string;
  title: string;
  desc: string;
  images: string[];
  mobileImages?: string[];
  url: string;
}

export const projectData: Project[] = [
	{
		tag: 'Web App',
		title: 'Skylight Safety Net',
		desc: 'A clean, reliable web app for field workflows and tracking.',
		images: [
			'/projects/skylight-hero.png',
			'/projects/skylight-1.png',
			'/projects/skylight-2.png',
			'/projects/skylight-3.png',
			'/projects/skylight-4.png',
		],
		url: 'https://skylightv2.vercel.app/',
	},
	{
		tag: 'Brand + Site',
		title: 'MR FACE Artist Gallery',
		desc: 'Simple funnel, strong copy, and a crisp identity system.',
		images: [
			'/projects/face-hero.png',
			'/projects/face-about.png',
			'/projects/face-gallery1.png',
			'/projects/face-gallery2.png',
			'/projects/face-commissions.png',
			'/projects/face-contact.png',
			'/projects/face-mobile1.png',
		],
		mobileImages: ['/projects/face-mobile1.png'],
		url: 'https://www.mrface.art/',
	},
	{
		tag: 'Landing Page',
		title: 'Duku Solutions Tech Consultants',
		desc: 'Fast build, clear messaging, and conversion-focused layout.',
		images: [
			'/projects/duku-hero.png',
			'/projects/duku-services.png',
			'/projects/duku-section1.png',
			'/projects/duku-section2.png',
			'/projects/duku-section3.png',
		],
		url: 'https://www.dukusolutions.com/',
	},
	{
		tag: 'Brand + Site',
		title: 'DGS Benefits',
		desc: 'Simple funnel, strong copy, and a crisp identity system.',
		images: [
			'/projects/dgs-hero.png',
			'/projects/dgs-about.png',
			'/projects/dgs-services.png',
			'/projects/dgs-contact.png',
			'/projects/dgs-blog.png',
		],
		url: 'https://www.dgsbenefits.com/',
	},
	{
		tag: 'Brand + Site',
		title: 'Skylight Safety Net Web App',
		desc: 'App design and development.',
		images: [
			'/projects/skylight-app5.png',
			'/projects/skylight-app3.png',
			'/projects/skylight-app4.png',
			'/projects/skylight-app6.png',
		],
		mobileImages: [
			'/projects/skylight-app3.png',
			'/projects/skylight-app4.png',
			'/projects/skylight-app5.png',
			'/projects/skylight-app6.png',
		],
		url: 'https://www.skylightsafety.net/',
	},
	{
		tag: 'Brand + Site',
		title: 'Dangelo Brothers Inc.',
		desc: 'Website design and development.',
		images: [
			'/projects/dangelo-hero.png',
			'/projects/dangelo-services.png',
			'/projects/dangelo-form.png',
			'/projects/dangelo-mobile.png',
		],
		url: 'https://www.dangelo-brothers.com/',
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
	{
		tag: 'Brand + Site',
		title: 'Tyee Restaurant & Motel',
		desc: 'Branding, logo design, website design and development.',
		images: [
			'/projects/tyee1.png',
			'/projects/tyee2.png',
			'/projects/tyee3.png',
		],
		url: 'https://tyee4u.com/',
	},
	{
		tag: 'Personal Media Site',
		title: 'Lenny Lavender Livestream',
		desc: 'Personal website design and development.',
		images: [
			'/projects/lavender-hero.png',
			'/projects/lavender-mobile-hero.png',
			'/projects/lavender-video.png',
		],
		url: 'https://www.lennylavender.com/',
	},
];

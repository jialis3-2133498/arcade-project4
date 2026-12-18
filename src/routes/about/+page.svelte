<script lang="ts">
	import { asset } from '$app/paths';
</script>

<svelte:head>
	<title>About | Arcade</title>
	<meta name="description" content="Learn about our background, education, and experience." />
</svelte:head>

<h1>Meet the Developers</h1>
<section>
	<h2>Jiali Sheng</h2>
	<img
		class="profile-photo"
		src={asset('images/Jiali_Sheng_Photo.png')}
		alt="Portrait of Jiali Sheng"
	/>
	<p>
		I am from China and now live in Seattle. Seattle is my favorite city on the planet so far! I
		like to run, cook, go to the gym, hike, listen to music, and watch movies!
	</p>
	<section>
		<h3>Education</h3>
		<p>
			I earned my Bachelor of Arts degree in Economics from the University of Washington. Studying
			economics has given me a different perspective on how the world works through the lens of money
			and resources. After graduating from UW in June 2025, I began a new chapter at Northeastern
			University in Seattle. I am currently pursuing a Master of Science in Computer Science and am
			interested in exploring interdisciplinary career opportunities at the intersection of economics
			and computer science.
		</p>
	</section>
	
	<section>
		<h3>Experience</h3>
		<p>
			During my undergraduate studies at UW, I had two part-time on-campus jobs. My first role was as
			a Student Coordinator in a campus dining hall, where I enjoyed working with people from diverse
			academic and cultural backgrounds. My second job was as a Student Specialist at UW Libraries.
			Through that experience, I learned the importance of reliable software systems and how they can
			support accuracy and efficiency when managing a large volume of daily updates.
		</p>
	</section>
	
</section>
<section>
	<h2>Jeremy Spicehandler</h2>
	<img
		class="profile-photo"
		src={asset('images/workperk.jpg')}
		alt="Portrait of Jeremy Spicehandler"
	/>
	<p>
		A New York native transplanted in the beautiful Seattle, I enjoy riding my bike,
		collecting and DJing vinyl, and collecting vintage electronics. 
	</p>
</section>
<section>
	<h3>Education</h3>
	<h4>High School and Undergrad</h4>
	<p>

	I grew up in Scarsdale and attended Scarsdale High School. After graduating I went on to
	college at SUNY Plattsburgh where eventually received my Bachelors of Science 
	degree in Hotel, Restaurant and Tourism Management from the School of Business and Economics
	and minoring in Business.</p>
	<h4>Goole IT Certificate</h4>
	<p>
	After several years of working in the service industry where I developed the ability to truly understand,
	anticipate, and ultimately meet the needs and expectations of clients, I made the change to a career in IT 
	by studying and obtaining a certificate on Coursera for the Google IT Professional Certificate in 2020. 
	This was in part prompted by the pandemic shutting everything down and moving people at an accelerated 
	rate to online marketplaces and the streaming space.
</p>
<h4>MSCS-Align at Northeastern University</h4>
<p>
	After several years of working in IT support roles I finally made the decision to go back to university
	and gain a deeper understanding of the systems I had been supporting. I began my first year at NEU in
	September of 2025 and have been exposed to languages like Java, Python and C. Currently learning web-development
	with HTML, CSS, and Javascript. I am also currently studying DBMS tools like MySQL and relational database fundamentals.
	I also took a course on Cloud Computing where I was exposed to, and implemented solutions 
	utilizing, Terraform, Docker, Github Actions, and various components of the AWS ecosystem. 
	I look forward to graduating in December of 2027!
	</p>
</section>

<section>
	<h3>Experience</h3>
	<h4>Bank Leumi</h4>
	<p>


		In 2021 I landed my first IT role: a three-month contract at Bank Leumi's Midtown Manhattan
		headquarters, preparing the office for a digital migration and a return to the office. Before the contract ended, 
		I was asked to stay on in desktop support. I wore a lot of hats: walk-up help for anyone who needed it, setting up 
		new hires' computers, 
		retiring devices and managing large e-waste pickups with the recycler, and whatever troubleshooting came up in between.
	</p>
	<h4>Valley National Bank</h4>
	<p>
		In summer 2022, Valley National Bank acquired Leumi's U.S. operations, and I was asked to help lead the migration that followed. 
		I led a team of three, trained a colleague to take over my desktop support work, and spent my days deploying and testing equipment 
		with users while sitting in meetings with technical and non-technical stakeholders from both banks. The merger had no shortage of 
		problems, and that's where I realized my years in the service industry had given me my strongest skills: listening closely, communicating 
		clearly, and solving problems while putting out fires. I stayed with Valley ultimately for two years before moving on to a better opportunity.
	</p>
	<h4>HCL Tech at Pepsico Global HQ</h4>
	<p>
		In 2023 I was hired by a multinational IT firm called HCL Tech to fulfill their support contract with Pepsico at their 
		global HQ in Purchase NY. I was to man their "Tech Bar". This was an incredibly fun place to work at a beautiful campus. 
		My duties were a lot less varied here than they had been at Valley, but I gained foundational skills of triaging various 
		tech issues with an emphasis for service with a quite often VIP customer base. Here again is where I realized that my ability 
		to communicate with clients and ease their concerns and worries is what set me apart from my peers at the tech bar.
	</p>
</section>

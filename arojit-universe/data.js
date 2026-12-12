// Edit everything here. A URL starting with ADD_ shows as "coming soon".
const PROFILE={name:'Arojit Paul',github:'https://github.com/Arojit45',linkedin:'https://linkedin.com/in/arojit-paul',email:'paularijit368@gmail.com',
whatsapp:'916009335633', // set to '' to hide
roles:['Java Full-Stack Developer','AI Engineering Explorer','MERN Stack Developer','Microservices & Backend Systems','Building Intelligent Applications']};
const P=(id,title,sub,desc,points,tech,repo,demo,metrics=[])=>({id,title,sub,desc,points,tech,repo,demo,metrics,image:`public/images/projects/${id}.png`});
const G='https://github.com/Arojit45/';
const PROJECTS=[
P('beacon','BEACON // AI-Powered Coding Platform','Where algorithms meet intelligent tutoring.','Practise DSA problems, run code, get personalized AI tutoring and track progress.',
['Architected and deployed five Spring Boot microservices','Asynchronous Judge0 pipeline with callback-driven testcase evaluation','Duplicate-callback protection, concurrency-safe state, atomic status transitions','Real-time results over WebSocket','Llama via Cloudflare: context-aware code analysis, persistent memory, Socratic debugging, learner insights','Prompt-injection defenses','Prometheus and Grafana monitoring; deployed on Render and Railway'],
'Java, TypeScript, React, Spring Boot, Spring Cloud, Llama, Cloudflare, Judge0, OAuth2, JWT, PostgreSQL, Prometheus, Grafana','ADD_BEACON_GITHUB_REPOSITORY_URL','https://beacon.com.vercel.app/'),
P('parivahan','PARIVAHAN SEWA 2.0 // Smart Transport','Making complex transport services easier to navigate.','AI assistance, RTO discovery, guided Driving Licence and Vehicle Registration flows, tracking and document guidance.',
['React + Spring Boot architecture with modular REST APIs','Spring Security authentication and authorization','Layered services, validation, centralized exception handling','11-language support and a regional-language audio guide','RAG-backed assistance and Leaflet.js maps'],
'Java, React, Spring Boot, Spring Security, Hibernate, PostgreSQL, Docker, Gemini API, RAG, Leaflet.js',G+'Parivahan_Sewa2.0','ADD_PARIVAHAN_DEMO_URL'),
P('campushub','CAMPUSHUB // EdTech Startup','Backend engineering beyond personal projects.','Backend Developer and founding-team member, December 2025 to present.',
['Backend service development and maintenance','JWT authentication, role-based access control, validation','MongoDB schema and query optimization','Redis TTL caching and rate limiting'],
'Node.js, Express.js, MongoDB, Redis, JWT','ADD_CAMPUSHUB_REPOSITORY_URL','ADD_CAMPUSHUB_DEMO_URL',['2,000+|daily users','13,000+|exam-period peak users','35+|REST APIs']),
P('apnabudget','APNABUDGET // Finance System','Helping students manage their money.','A student-focused finance management app.',
['8+ modules and 30+ REST APIs','Spring Security, JWT, custom filters, cookie-based auth','Redis caching; built frontend and backend'],
'Java, Spring Boot, Spring Security, MySQL, Redis, React',G+'Student-Budget','ADD_APNABUDGET_DEMO_URL'),
P('ai-mock-interview','AI MOCK INTERVIEW // Voice System','An interviewer that speaks and listens.','Voice-based, structured mock interviews in the browser.',
['Browser speech recognition and synthesis','Voice and speed selection, auto-read and stop controls','Editable text input as a fallback'],
'React, Tailwind CSS, Spring Boot, PostgreSQL, Gemini API','ADD_AI_INTERVIEW_REPOSITORY_URL','ADD_AI_INTERVIEW_DEMO_URL'),
P('aquavision','AQUAVISION // Water Monitoring','Technology for a cleaner environment.','Smart India Hackathon concept: a floating device for water-pollution monitoring.',[],'Environment, Hackathon concept','ADD_AQUAVISION_REPOSITORY_URL','ADD_AQUAVISION_DEMO_URL')];
const SIDE=[['ACP Bank','ACP-BANK','acp-bank'],['FLY-RIDE','FLY-RIDE','fly-ride'],['URL Shortener','Url_Shortener_Arojit','url-shortener'],['Nature Nexus','Nature-Nexus','nature-nexus']];
const TIMELINE=[['Dec 2025 – Present','CampusHub · Backend Developer, Founding Team','Backend, authentication and authorization, REST APIs, database optimization, production traffic.'],
['Oct – Nov 2025','Yozex · Freelance Web Developer','Built a production site for startup client gartak.com, 20+ REST APIs, integrated the frontend, contributed to a 30% cut in development time.']];
const WINS=[['🏆','Smart India Hackathon 2024','Finalist, selected among 75,000+ teams nationwide'],['🥉','NIRMITI 2024','3rd place for problem-solving and teamwork'],['🧠','DSA Milestone','300+ problems on LeetCode and GeeksforGeeks'],['🎓','B.Tech CSE · 2027','Regent Education and Research Foundation, CGPA 8.0/10']];
// group: [level, technologies]
const TECH={'Core languages':['CORE','Java 17,JavaScript,TypeScript,C,Python,SQL,HTML,CSS'],'Java backend engine':['CORE','Spring Boot,Spring MVC,Spring Security,Spring Cloud,Hibernate,REST APIs,Microservices,API Gateway,JWT,OAuth2'],'Frontend':['HANDS-ON','React,Angular'],'MERN cluster':['HANDS-ON','MongoDB,Express.js,React,Node.js'],'AI lab':['EXPLORING','LLMs,Llama,RAG,Spring AI,Gemini API,OpenAI APIs,Embeddings,Conversational Memory,AI Apps'],'Databases':['HANDS-ON','PostgreSQL,MongoDB,MySQL,Redis'],'DevOps & tools':['HANDS-ON','Docker,AWS,Git,GitHub,Postman,Swagger,Maven,JUnit,IntelliJ IDEA,VS Code,Prometheus,Grafana,Render,Railway,Vercel']};
const USED={Java:'Beacon, ApnaBudget, Parivahan Sewa','Spring Boot':'Beacon, ApnaBudget, Parivahan Sewa',React:'Beacon, Parivahan, ApnaBudget, AI Mock Interview','Node.js':'CampusHub',Llama:'Beacon',RAG:'Beacon, Parivahan Sewa'};
USED['Java 17']=USED.Java;

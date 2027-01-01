// Supervised nearest-neighbour question classifier. Only approved answers are displayed.
const topics=[
['About me','who is aditya raj|introduce yourself|tell me about him|background profile bio|about aditya|name|hello|hi|hey','Aditya is a final-year B.Tech student and a technical intern at RishiKirti Technologies. He builds JD Edwards tools and web apps, including an AI-assisted Python debugger.'],
['Projects','projects portfolio|what has he built|show me his work|what apps did aditya make|best project|what has aditya built','His projects include JDE Report Manager, DebugAI, Employee Enquiry and an AIS monitoring prototype. Ask me about any one of them or open Projects for the implementation details.'],
['Skills','skills|tech stack|programming languages|frameworks tools technologies|what does he know|react javascript typescript node python java sql flask backend frontend','Aditya uses React and TypeScript for interfaces, Node.js or Flask for APIs, and SQLite for storage. He also works with JD Edwards EnterpriseOne, AIS, Java and SOAP.'],
['Projects','debugai tech stack|debugai|how does debugai work|debug ai|python debugger|ai|ai project|artificial intelligence|groq api|ai integration|how does he use ai|ai experience|what has aditya built with ai','In DebugAI, Aditya connects a React editor to Python and Flask. Python checks syntax first. The Groq API then suggests possible logic errors and answers follow-up questions. He added request limits and handles provider outages.'],
['Projects','report manager tech stack|report manager|jde report manager|reports pdf|ube report|jobs dashboard','JDE Report Manager lets a signed-in user submit reports, check job status and preview PDFs. Aditya built it with React, TypeScript, Node.js, SQLite and JD Edwards AIS.'],
['Projects','employee enquiry|employee records|employee application|employee details','Aditya built a 12-tab JD Edwards application with five custom tables, five Business Views and four reusable subforms. It supports employee search, creation and updates.'],
['Projects','observability|ais monitoring|orchestration|monitor|performance dashboard','AIS Observability is a read-only prototype. Aditya verified authentication and queried the performance and exception tables. Its coverage depends on which events JD Edwards records.'],
['Skills','jde|jd edwards|erp|oracle enterpriseone|ais|jde experience|enterprise experience','Aditya works with EnterpriseOne 9.2, custom tables, Business Views and Event Rules. He also connects web apps to AIS for report submission and monitoring.'],
['About me','experience|internship|work experience|current role|where does he work|company employer|rishikirti|professional experience','Aditya is a technical intern at RishiKirti Technologies Private Limited. His work includes developing and testing EnterpriseOne applications and integrating AIS REST APIs.'],
['Resume','education|college|degree|university|graduation|marks percentage|btech|academic qualifications','Aditya is in his final year of B.Tech at Vishveshwarya Group of Institutions. His résumé lists 71% and expected graduation in 2027.'],
['Skills','learning|currently learning|what is he studying|bssv|business services|soap|jdeveloper','He is learning JD Edwards Business Services in Java. He tested a SOAP greeting service with valid input and verified that a missing name returns a validation fault.'],
['Contact','hire|why should we hire him|strengths|why hire aditya|job fit|roles|opportunities|availability','Aditya can follow a feature from a React interface through an API to an enterprise system. Report Manager shows that range, and DebugAI shows how he combines deterministic checks with AI suggestions. He is open to software development and JD Edwards roles.'],
['Contact','contact|reach|email|linkedin|github|get in touch','Email raj828844@gmail.com. The Contact app also links to his GitHub and LinkedIn profiles.'],
['Resume','resume|cv|download resume','Open Resume for a one-page PDF covering his internship, projects, skills and education.'],
['Ask AI','how do you work|are you ai|assistant model|how does this assistant work|this portfolio ai','I use a small nearest-neighbour classifier in your browser to match questions to prepared answers. I do not call an external chatbot or store your questions on a server.']
]
const stop=new Set('i a an the of to in he him his she it has have had does do is are can me my aditya raj please tell give what who where how with about and did for show you your on'.split(' '))
function tokens(s){return (s.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(t=>!stop.has(t))}
function features(s){const m=new Map;for(let t of tokens(s)){m.set(t,2);if(t.length>3)for(let i=0;i<t.length-2;i++)m.set('#'+t.slice(i,i+3),.6)}return m}
const norm=m=>Math.hypot(...m.values())||1
const samples=topics.flatMap(([,q],i)=>q.split('|').map(s=>[i,features(s)]))
function answer(q){
if(/^(who is |about )?aditya( raj)?[? .!]*$/i.test(q.trim()))return topics[0]
if(/^(tell me about aditya|what does (he|aditya) do|who are you|tell me about yourself)/i.test(q.trim()))return topics[0]
const v=features(q);let best=.39,chosen
for(const [i,x] of samples){let score=0;for(const [t,n] of x)score+=n*(v.get(t)||0)
score/=norm(v)*norm(x);if(score>best){best=score;chosen=topics[i]}}
return chosen||['Contact','','I don’t have a verified answer for that. Try a project name, skills or education, or reach Aditya directly.']
}

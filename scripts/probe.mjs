const q=async(query)=>(await (await fetch("https://api.github.com/graphql",{method:"POST",headers:{Authorization:`Bearer ${process.env.GITHUB_TOKEN}`},body:JSON.stringify({query})})).json());
const w=[];
for(let d=18;d<=25;d++)w.push([`d${d}`,`2026-12-${d}T00:00:00Z`,`2026-12-${d}T23:59:59Z`]);
w.push(["week","2026-12-18T00:00:00Z","2026-12-24T23:59:59Z"]);
for(let h=0;h<24;h+=6)w.push([`h${h}`,`2026-12-25T${String(h).padStart(2,"0")}:00:00Z`,`2026-12-25T${String(h+5).padStart(2,"0")}:59:59Z`]);
const r=await q(`{viewer{login} user(login:"halilozel1903"){${w.map(([a,f,t])=>`${a}:contributionsCollection(from:"${f}",to:"${t}"){totalCommitContributions restrictedContributionsCount totalRepositoriesWithContributedCommits commitContributionsByRepository(maxRepositories:100){repository{isPrivate nameWithOwner} contributions(first:9){totalCount nodes{commitCount occurredAt}}}}`).join("\n")}}}`);
console.log(JSON.stringify(r.errors),JSON.stringify(r.data?.viewer));
for(const [k,c] of Object.entries(r.data?.user||{})){const l=c.commitContributionsByRepository;const s=l.map(x=>x.contributions.nodes.reduce((a,n)=>a+n.commitCount,0));console.log(k,"total",c.totalCommitContributions,"restricted",c.restrictedContributionsCount,"repos",c.totalRepositoriesWithContributedCommits,"listed",l.length,"sum",s.reduce((a,b)=>a+b,0),"min",Math.min(...s),"private",l.filter(x=>x.repository.isPrivate).length,"occ",[...new Set(l.flatMap(x=>x.contributions.nodes.map(n=>n.occurredAt)))].slice(0,4).join())}

import readline from 'readline';
import fs from 'fs';
import fsp from 'fs/promises';
import path from 'path';
import {exec, spawn} from 'child_process';

const rl = readline.createInterface({input:process.stdin, output:process.stdout});
const prompt = (query) => new Promise(resolve => {
	rl.question(query, answer => {resolve(answer === '' ? null : answer);});
});

const items = fs.readdirSync('../recipes',{withFileTypes:true}).filter(i=>i.isDirectory).map(i=>i.name);
const recipe = {
	version:'4.0.0',
	meal:[],
	diet:[],
	style:[],
	hero:[],
	keyword:[],
};
const recipeInfo = {};

//Functions
async function tagIn(filter){
	let tag = await prompt(`${filter} Tags\n\t`);
	while (tag){
		if (!recipe[filter].includes(tag)){
			recipe[filter].push(tag);
		}
		tag = await prompt('\t');
	}
}

let title = await prompt('Recipe Title\n\t');
while (!title || items.includes(title)){
	title = await prompt('Try Something Different\n\t');
}
recipe.title = title;

do {
	await tagIn('meal');
} while (recipe.meal.length < 1);
recipe.type = recipe.meal[0];

await tagIn('style');
await tagIn('diet');
await tagIn('hero');
await tagIn('keyword');

do {
	let tag = await prompt('Yield\n\t');
	if (tag || +tag > 0){
		recipeInfo.Yield = +tag;
	}
} while (!recipeInfo.Yield);

recipeInfo.Serves = await prompt('Serves\n\t') || 'Serves';

for (let t of ['Prep Time','Marinate Time','Cook Time','Rest Time','Chill Time','Derivative']){
	let tag = await prompt(`${t}\n\t`);
	if (tag){
		recipeInfo[t] = tag;
	}
}
rl.close();

let file = path.join('../recipes',recipe.title,'Recipe.js');

await fsp.mkdir(path.dirname(file), {recursive:true});
let content = `let recipeData = ${JSON.stringify(recipe, null, '\t')};`;
content += `
{ let h = new header(\`${recipe.title}\`);
	h.add(\`\`);
}`;
if (recipe.style[0]){
	content += `
{ let i = new info('Style',\`${recipe.style}\`); }`;
}
for (let t of ['Perp Time','Marinate Time','Cook Time','Rest Time','Chill Time']){
	if (recipeInfo[t]){
		content += `
{ let i = new info('${t}', \`${recipeInfo[t]}\`);}`;
	}
}

content += `
{ let i = new serving('Yield',${recipeInfo.Yield}, \`${recipeInfo.Serves}\`);}
`;

if (recipe.Derivative){
	content += `{let i = new info('Derivative', \`${recipeInfo.Derivative}\`);}
`;
}

content += `
{ let i = new ingredient();
	i.add();
}

{ let m = new method();
	m.add(\`\`);
}

{ let n = new notes();
	n.add(\'\');
}

{ let n = new nutrition();
	n.show();
}
`;

await fsp.writeFile(file, content);

await exec('node generateList', ()=>{});

let command = process.platform === 'win32' ? 'explorer.exe' : 'xdg-open';
spawn(command, [path.join('../recipes',recipe.title)]);
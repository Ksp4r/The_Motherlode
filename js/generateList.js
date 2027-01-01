const fs = require('fs');
const path = require('path');

let itemList = fs.readdirSync('../recipes',{withFileTypes:true});
let recipeList = [], skip;

for(let item of itemList){
	let itemPath = path.join('../recipes',item.name, 'Recipe.js');
	let code = fs.readFileSync(itemPath, 'utf8');
	
	let data = code.match(/(?:const|let|var)\s+recipeData\s*=\s{*([\s\S]*?)}/);
	if (data && data[1]){
		try {
			let result;
			eval(`result = {${data[1]}};`);
			if (typeof(result) == 'object'){
				recipeList.push(result);
			} else { throw new Error(`Expected object, got ${typeof(result)}`);}
		} catch (err){
			console.error(`Error in ${item.name}`);
			console.error(err);
			skip = true;
		}
	} else {
		console.error('Data not found in: ', item.name);
		skip = true;
	}
	if (skip) break;
}

if (!skip){
	fs.writeFile('List.js', `window.recipes = ${JSON.stringify(recipeList, null, '\t')};`, (err)=>{if (err){console.error('Error writing list: ', err)}});
}
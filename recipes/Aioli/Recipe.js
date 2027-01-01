const recipeData = {"title":"Aioli","version":"2.3.1","type":"Condiment","meal":["Condiment","Dip"],"style":[],"diet":["Keto"],"hero":[],"keyword":[]}

//Version 2.3.1






h = new header(`Aioli`,`Condiment`);
	h.add('This is the easiest thing to make, dont buy it! Use this as a raw veggie dip to get a daily dose of omega 3. It’s a fantastic way to eat raw garlic, which acts like an antibiotic in the body, a great recipe for colds and flu.');

i = new info('Derivative','Deborah Murtagh');

i = new ingredient();
	i.add(8, ' cloves garlic','Note 1');
	i.add(1, ' whole egg','or 2 egg yolks');
	i.add(2, ' tbsp apple cider vinegar');
	i.add(0.75, ' cup olive oil');
	i.add(0.5, ' cup flaxseed oil','or hemp oil');
	i.add(1, ' pinch salt');

m = new method();
	m.add('Add your garlic, egg, salt, and vinegar into your food processor or blender and turn on until the garlic is blitzed.');
	m.add('Mix the two oils together then slowly pour into the blender is a thin steady stream.');
	m.add('As soon as all your oil has blended in, turn off the blender immediately.<note-ref>, Note 3</note-ref>');
	m.add('Store in a glass jar in the fridge.');

n = new notes();
	m.add('Garlic grows in flavour over time! If you are making this dish to eat immediately then add more garlic, if you are refrigerating it add less.');m.add('This will store in the fridge for a good week or more, if in a clean sealed jar.');
	m.add('If your aioli splits this simply means you have tried to force too much oil into the fat of the egg yolk so it won’t emulsify properly. Simply remove mixture from your blender and begin again by whipping up 2 egg yolks, then drizzle the split mixture back into your egg slowly');



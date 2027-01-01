const recipeData = {"title":"Creme Brulee","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Creme Brulee`,`Dessert`,`A classic French Cr鑝e Br没l閑 with a silky smooth rich custard and crunchy caramel top. it抯 a stunner - and so easy!`);

i = new info('Prep Time', '10 min');

 i = new info('Cook Time', '40 min');

 i = new serving('Yield', 4, 'Serves');

 i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
i.add(500, 'ml pure cream<note-ref>, note 1');
i.add(1, ' vanilla pod<note-ref>, or 1 tsp vanilla paste, note 2');
i.add(5, ' egg yolkes');
i.add(50, 'g caster sugar');
i.add(40, 'g caster sugar');

i = new ingredient('Toffee Topping:');
i.add(40, 'g caster sugar');

m = new method('');
m.add('Split vanilla pod down the middle and scrape the seeds out using a small knife. Place into saucepan with cream and the empty vanilla pod.');
m.add('Simmer uncovered over low heat for 10 minutes. Remove from stove and set aside to infuse for 1 hour with lid on (you can skip this step if using paste, just let it cool to lukewarm). Remove vanilla pod. Skim off any skin that has formed on the surface.');
m.add('Preheat oven to 130&deg;C. Place 4 x 150 ml empty ramekins in a baking pan with high enough sides that enough water can be poured in to come halfway up ramekins.');
m.add('Boil a kettle of water. Whisk egg yolks and sugar until just well combined. don抰 whisk too much, as this can create bubbles.');
m.add('Pour cream into eggs and gently stir to combine. Divide mixture between ramekins with a soup ladle.');
m.add('Pour in enough boiling water so it comes halfway up the sides of the ramekins. (If you have too much water, ramekins will float around - not good!)');
m.add('Bake for 35 - 40 minutes, or until the custard is set but there is still a slight wobble when you GENTLY give the ramekin a little shake.');
m.add('Remove ramekins from water. Leave to cool, then refrigerate for at least 6 hours and preferably overnight (up to 3 days is OK).');

m = new method('Blow torch method:');
m.add('Sprinkle &frac12; tsp sugar over the surface of each cr鑝e br没l閑. Use a blow torch to melt and caramelise the sugar. Serve immediately.');

m = new method('Grill / broiler method:');
m.add('Cr鑝e br没l閑 should be first refrigerated overnight. Preheat grill to high. Place cr鑝e br没l閑 under grill for 1 minute or until sugar is melted and caramelised. Refrigerate afterwards for at least 20 minutes and up to 1 hour (to reset custard immediately under toffee), then serve.');

m = new method('Cr鑝e br没l閑 perfect texture:');
m.add('The texture should be like a very thick yogurt, rather than set so it is sliceable like cake or even like a soft set jelly. When you take a scoop, the custard should barely hold together, but shouldn抰 be melting or running. When you take a bite the custard should literally just melt in your mouth.');

n = new notes();
n.add('This recipe calls for pure cream. Thickened cream also works, but pure cream will give a cleaner, more refined mouthfeel (in my opinion). Light cream does work too but it lacks the richness;');
n.add('It抯 most authentic to use a vanilla pod but you could use vanilla bean paste. You really want those little black vanilla seeds visible for the true experience!!');
n.add('Here抯 my list of what I do with them and all my egg white recipes can be found in this recipe collection.');
n.add('Adapted in part from the Creme Br没l閑 recipe from Manu Fiedel抯 French Kitchen cookbook.');

n = new nutrition();
n.serve = '173g';
n.energy = '599cal';
n.protein.v = '6g';
n.fat.v = '52.6g';
n.sfat.v = '31.2g';
n.chol.v = '436mg';
n.carbs.v = '29.3g';
n.sugar.v = '25.3g';
n.Fe.v = '0.5mg';
n.Na.v = '58mg';
n.K.v = '118mg';
n.Ca.v = '110mg';
n.vitA.v = '2,150IU';
n.vitC.v = '0.8mg';
n.show();



